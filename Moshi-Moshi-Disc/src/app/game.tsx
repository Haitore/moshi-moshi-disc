import { useEffect, useState } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  useColorScheme,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  Disc3,
  Music2,
  Users,
  ChevronRight,
  Clock3,
  LogOut,
} from "lucide-react-native";

import { useGameStore } from "@/store/game-store";

const palette = {
  light: {
    background: "#FFF9F0",
    surface: "#FFFFFF",
    text: "#28243A",
    secondary: "#777386",
    border: "#EEE8E0",
    purple: "#8B5CF6",
    coral: "#FF6B6B",
    turquoise: "#35C9B5",
  },
  dark: {
    background: "#171522",
    surface: "#242132",
    text: "#F8F5FF",
    secondary: "#B5AEC7",
    border: "#383449",
    purple: "#A78BFA",
    coral: "#FF7777",
    turquoise: "#50DCC7",
  },
};

export default function GameScreen() {
  const router = useRouter();
  const scheme = useColorScheme();
  const colors = palette[scheme === "dark" ? "dark" : "light"];
  const styles = createStyles(colors);

  const [isLeaving, setIsLeaving] = useState(false);

  const players = useGameStore((state) => state.players);
  const currentPlayerIndex = useGameStore((state) => state.currentPlayerIndex);
  const gameStarted = useGameStore((state) => state.gameStarted);
  const nextTurn = useGameStore((state) => state.nextTurn);
  const resetGame = useGameStore((state) => state.resetGame);

  useEffect(() => {
    if (!isLeaving && (!gameStarted || players.length === 0)) {
      router.replace("/setup");
    }
  }, [gameStarted, players.length, router, isLeaving]);

  const currentPlayer = players[currentPlayerIndex];

  if (!currentPlayer) {
    return null;
  }

  function leaveGame() {
    setIsLeaving(true);
    resetGame();
    router.replace("/(tabs)");
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Encabezado */}
        <View style={styles.header}>
          <View style={styles.brand}>
            <Disc3 size={24} color={colors.purple} />
            <Text style={styles.brandText}>MOSHI-MOSHI DISC</Text>
          </View>

          <Pressable onPress={leaveGame} style={styles.exitButton}>
            <LogOut size={19} color={colors.secondary} />
          </Pressable>
        </View>

        {/* Estado de la partida */}
        <View style={styles.gameLabel}>
          <View style={styles.statusDot} />
          <Text style={styles.gameLabelText}>PARTIDA EN CURSO</Text>
        </View>

        <Text style={styles.title}>¡Tu turno!</Text>
        <Text style={styles.subtitle}>
          Escucha con atención y demuestra cuánto sabes de música.
        </Text>

        {/* Jugador activo */}
        <View style={styles.activePlayerCard}>
          <View
            style={[
              styles.activeAvatar,
              { backgroundColor: currentPlayer.color },
            ]}
          >
            <Text style={styles.avatarLetter}>
              {currentPlayer.name.charAt(0).toUpperCase()}
            </Text>
          </View>

          <View style={styles.activePlayerInfo}>
            <Text style={styles.activePlayerLabel}>JUGADOR ACTUAL</Text>
            <Text style={styles.activePlayerName}>{currentPlayer.name}</Text>
          </View>

          <View style={styles.turnBadge}>
            <Text style={styles.turnBadgeText}>
              {currentPlayerIndex + 1}/{players.length}
            </Text>
          </View>
        </View>

        {/* Participantes */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <Users size={18} color={colors.secondary} />
            <Text style={styles.sectionTitle}>Participantes</Text>
          </View>
          <Text style={styles.sectionCount}>{players.length} jugadores</Text>
        </View>

        <View style={styles.playersRow}>
          {players.map((player, index) => {
            const isActive = index === currentPlayerIndex;

            return (
              <View key={player.id} style={styles.miniPlayer}>
                <View
                  style={[
                    styles.miniAvatar,
                    { backgroundColor: player.color },
                    isActive && styles.activeMiniAvatar,
                  ]}
                >
                  <Text style={styles.miniAvatarText}>
                    {player.name.charAt(0).toUpperCase()}
                  </Text>
                </View>

                <Text
                  numberOfLines={1}
                  style={[
                    styles.miniPlayerName,
                    isActive && { color: colors.purple, fontWeight: "900" },
                  ]}
                >
                  {player.name}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Área de canción */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <Music2 size={18} color={colors.secondary} />
            <Text style={styles.sectionTitle}>Canción actual</Text>
          </View>
        </View>

        <View style={styles.songCard}>
          <View style={styles.songIcon}>
            <Disc3 size={43} color={colors.purple} />
          </View>

          <Text style={styles.songTitle}>Tu próxima canción</Text>
          <Text style={styles.songDescription}>
            Aquí aparecerá la canción cuando conectemos Spotify.
          </Text>

          <View style={styles.spotifyPlaceholder}>
            <Music2 size={16} color={colors.turquoise} />
            <Text style={styles.spotifyPlaceholderText}>
              REPRODUCCIÓN PENDIENTE DE CONFIGURAR
            </Text>
          </View>
        </View>

        {/* Línea temporal */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <Clock3 size={18} color={colors.secondary} />
            <Text style={styles.sectionTitle}>Tu línea temporal</Text>
          </View>
          <Text style={styles.sectionCount}>0 canciones</Text>
        </View>

        <View style={styles.timeline}>
          <View style={styles.timelineEmptyIcon}>
            <Disc3 size={29} color={colors.secondary} />
          </View>

          <Text style={styles.timelineTitle}>
            ¡Tu historia musical comienza aquí!
          </Text>

          <Text style={styles.timelineDescription}>
            Las canciones que consigas colocar correctamente aparecerán en esta
            línea temporal.
          </Text>
        </View>

        {/* Avanzar turno */}
        <Pressable
          onPress={nextTurn}
          style={({ pressed }) => [
            styles.nextButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.nextButtonText}>Siguiente jugador</Text>
          <ChevronRight size={22} color="#FFFFFF" />
        </Pressable>

        <Text style={styles.footer}>
          TURNO DE {currentPlayer.name.toUpperCase()}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(colors: typeof palette.light) {
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      paddingHorizontal: 23,
      paddingTop: 12,
      paddingBottom: 30,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    brand: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    brandText: {
      color: colors.text,
      fontSize: 12,
      fontWeight: "900",
      letterSpacing: 1,
    },
    exitButton: {
      width: 42,
      height: 42,
      borderRadius: 14,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: "center",
      justifyContent: "center",
    },
    gameLabel: {
      flexDirection: "row",
      alignItems: "center",
      gap: 7,
      marginTop: 30,
    },
    statusDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: colors.turquoise,
    },
    gameLabelText: {
      color: colors.turquoise,
      fontSize: 10,
      fontWeight: "900",
      letterSpacing: 1.4,
    },
    title: {
      color: colors.text,
      fontSize: 31,
      fontWeight: "900",
      marginTop: 9,
    },
    subtitle: {
      color: colors.secondary,
      fontSize: 13,
      lineHeight: 19,
      marginTop: 5,
      marginBottom: 22,
    },
    activePlayerCard: {
      flexDirection: "row",
      alignItems: "center",
      gap: 13,
      padding: 16,
      borderRadius: 21,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    activeAvatar: {
      width: 55,
      height: 55,
      borderRadius: 18,
      alignItems: "center",
      justifyContent: "center",
    },
    avatarLetter: {
      color: "#FFFFFF",
      fontSize: 24,
      fontWeight: "900",
    },
    activePlayerInfo: {
      flex: 1,
    },
    activePlayerLabel: {
      color: colors.secondary,
      fontSize: 9,
      fontWeight: "900",
      letterSpacing: 1,
    },
    activePlayerName: {
      color: colors.text,
      fontSize: 19,
      fontWeight: "900",
      marginTop: 4,
    },
    turnBadge: {
      backgroundColor: colors.background,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 12,
    },
    turnBadgeText: {
      color: colors.purple,
      fontSize: 12,
      fontWeight: "900",
    },
    sectionHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: 25,
      marginBottom: 13,
    },
    sectionTitleRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    sectionTitle: {
      color: colors.text,
      fontSize: 15,
      fontWeight: "800",
    },
    sectionCount: {
      color: colors.secondary,
      fontSize: 11,
      fontWeight: "600",
    },
    playersRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 14,
    },
    miniPlayer: {
      alignItems: "center",
      width: 65,
      gap: 6,
    },
    miniAvatar: {
      width: 39,
      height: 39,
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
    },
    activeMiniAvatar: {
      borderWidth: 3,
      borderColor: colors.text,
    },
    miniAvatarText: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "900",
    },
    miniPlayerName: {
      color: colors.secondary,
      fontSize: 10,
      fontWeight: "600",
      maxWidth: 65,
    },
    songCard: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 21,
      padding: 22,
      alignItems: "center",
    },
    songIcon: {
      width: 82,
      height: 82,
      borderRadius: 25,
      backgroundColor: colors.background,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 15,
    },
    songTitle: {
      color: colors.text,
      fontSize: 17,
      fontWeight: "900",
    },
    songDescription: {
      color: colors.secondary,
      fontSize: 12,
      lineHeight: 18,
      textAlign: "center",
      marginTop: 7,
      maxWidth: 245,
    },
    spotifyPlaceholder: {
      flexDirection: "row",
      alignItems: "center",
      gap: 7,
      backgroundColor: colors.background,
      paddingHorizontal: 11,
      paddingVertical: 9,
      borderRadius: 12,
      marginTop: 18,
    },
    spotifyPlaceholderText: {
      color: colors.secondary,
      fontSize: 8,
      fontWeight: "900",
      letterSpacing: 0.5,
    },
    timeline: {
      minHeight: 175,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderStyle: "dashed",
      borderRadius: 21,
      alignItems: "center",
      justifyContent: "center",
      padding: 22,
    },
    timelineEmptyIcon: {
      width: 55,
      height: 55,
      borderRadius: 18,
      backgroundColor: colors.background,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 12,
    },
    timelineTitle: {
      color: colors.text,
      fontSize: 14,
      fontWeight: "800",
      textAlign: "center",
    },
    timelineDescription: {
      color: colors.secondary,
      fontSize: 11,
      lineHeight: 17,
      textAlign: "center",
      marginTop: 7,
      maxWidth: 260,
    },
    nextButton: {
      minHeight: 60,
      backgroundColor: colors.purple,
      borderRadius: 19,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      marginTop: 25,
    },
    nextButtonText: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "900",
    },
    pressed: {
      opacity: 0.8,
      transform: [{ scale: 0.98 }],
    },
    footer: {
      color: colors.secondary,
      fontSize: 9,
      fontWeight: "800",
      letterSpacing: 1,
      textAlign: "center",
      marginTop: 20,
    },
  });
}
