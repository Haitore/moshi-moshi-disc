import { useGameStore } from '@/store/game-store';
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  useColorScheme,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Users,
  Plus,
  X,
  Disc3,
  ChevronRight,
} from 'lucide-react-native';

const palette = {
  light: {
    background: '#FFF9F0',
    surface: '#FFFFFF',
    text: '#28243A',
    secondary: '#777386',
    border: '#EEE8E0',
    purple: '#8B5CF6',
    coral: '#FF6B6B',
    turquoise: '#35C9B5',
    yellow: '#FFC857',
  },
  dark: {
    background: '#171522',
    surface: '#242132',
    text: '#F8F5FF',
    secondary: '#B5AEC7',
    border: '#383449',
    purple: '#A78BFA',
    coral: '#FF7777',
    turquoise: '#50DCC7',
    yellow: '#FFD477',
  },
};

const playerColors = [
  '#FF6B6B',
  '#8B5CF6',
  '#35C9B5',
  '#FFC857',
  '#477BEB',
  '#F472B6',
  '#F97316',
  '#84CC16',
];

type Player = {
  id: number;
  name: string;
  color: string;
};

export default function SetupScreen() {
  const router = useRouter();
  const setGamePlayers = useGameStore((state) => state.setPlayers);
  const startGameStore = useGameStore((state) => state.startGame);
  const scheme = useColorScheme();
  const colors = palette[scheme === 'dark' ? 'dark' : 'light'];
  const styles = createStyles(colors);

  const [players, setPlayers] = useState<Player[]>([
    { id: 1, name: 'Jugador 1', color: playerColors[0] },
    { id: 2, name: 'Jugador 2', color: playerColors[1] },
  ]);

  const [nextId, setNextId] = useState(3);

  function addPlayer() {
    if (players.length >= 8) return;

    setPlayers([
      ...players,
      {
        id: nextId,
        name: `Jugador ${nextId}`,
        color: playerColors[players.length],
      },
    ]);

    setNextId(nextId + 1);
  }

  function removePlayer(id: number) {
    if (players.length <= 2) return;

    setPlayers(players.filter((player) => player.id !== id));
  }

  function updatePlayerName(id: number, name: string) {
    setPlayers((current) =>
      current.map((player) =>
        player.id === id ? { ...player, name } : player
      )
    );
  }

  function updatePlayerColor(id: number, color: string) {
    setPlayers((current) =>
      current.map((player) =>
        player.id === id ? { ...player, color } : player
      )
    );
  }

  function startGame() {
  const unnamedPlayer = players.find(
    (player) => !player.name.trim()
  );

  if (unnamedPlayer) {
    Alert.alert(
      'Falta un nombre',
      'Todos los jugadores necesitan tener un nombre.'
    );
    return;
  }

  const finalPlayers = players.map((player) => ({
    ...player,
    name: player.name.trim(),
  }));

  setGamePlayers(finalPlayers);
  startGameStore();

  router.replace('/game' as never);
}

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Encabezado */}
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <ArrowLeft size={22} color={colors.text} />
          </Pressable>

          <View style={styles.headerBrand}>
            <Disc3 size={21} color={colors.purple} />
            <Text style={styles.brandText}>MOSHI-MOSHI DISC</Text>
          </View>
        </View>

        {/* Título */}
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Users size={27} color="#FFFFFF" />
          </View>

          <Text style={styles.title}>¿Quiénes van a jugar?</Text>

          <Text style={styles.description}>
            Reúnan a sus amigos y preparen sus nombres.
            ¡La diversión comienza aquí!
          </Text>
        </View>

        {/* Contador */}
        <View style={styles.counterContainer}>
          <View>
            <Text style={styles.counterTitle}>Jugadores</Text>
            <Text style={styles.counterSubtitle}>
              Mínimo 2 · Máximo 8
            </Text>
          </View>

          <View style={styles.counterBadge}>
            <Text style={styles.counterNumber}>{players.length}</Text>
            <Text style={styles.counterTotal}>/ 8</Text>
          </View>
        </View>

        {/* Lista de jugadores */}
        <View style={styles.playerList}>
          {players.map((player, index) => (
            <View key={player.id} style={styles.playerCard}>
              <View
                style={[
                  styles.playerAvatar,
                  { backgroundColor: player.color },
                ]}
              >
                <Text style={styles.playerAvatarText}>
                  {player.name.trim().charAt(0).toUpperCase() || '?'}
                </Text>
              </View>

              <View style={styles.playerInfo}>
                <Text style={styles.playerLabel}>
                  JUGADOR {index + 1}
                </Text>

                <TextInput
                  value={player.name}
                  onChangeText={(value) =>
                    updatePlayerName(player.id, value)
                  }
                  placeholder="Escribe un nombre"
                  placeholderTextColor={colors.secondary}
                  maxLength={18}
                  autoCapitalize="words"
                  returnKeyType="done"
                  style={styles.nameInput}
                />

                <View style={styles.colorOptions}>
                  {playerColors.map((color) => (
                    <Pressable
                      key={color}
                      onPress={() => updatePlayerColor(player.id, color)}
                      style={[
                        styles.colorOption,
                        { backgroundColor: color },
                        player.color === color && styles.selectedColor,
                      ]}
                    />
                  ))}
                </View>
              </View>

              <Pressable
                onPress={() => removePlayer(player.id)}
                disabled={players.length <= 2}
                style={[
                  styles.removeButton,
                  players.length <= 2 && styles.disabledButton,
                ]}
              >
                <X
                  size={18}
                  color={
                    players.length <= 2
                      ? colors.border
                      : colors.secondary
                  }
                />
              </Pressable>
            </View>
          ))}
        </View>

        {/* Agregar jugador */}
        <Pressable
          onPress={addPlayer}
          disabled={players.length >= 8}
          style={[
            styles.addButton,
            players.length >= 8 && styles.disabledAddButton,
          ]}
        >
          <View style={styles.addIcon}>
            <Plus size={20} color={colors.purple} />
          </View>

          <Text style={styles.addButtonText}>
            {players.length >= 8
              ? 'Máximo de jugadores alcanzado'
              : 'Agregar jugador'}
          </Text>
        </Pressable>

        {/* Información */}
        <View style={styles.tipContainer}>
          <View style={styles.tipDot} />
          <Text style={styles.tipText}>
            Cada jugador tendrá un color para identificarlo
            durante la partida.
          </Text>
        </View>

        {/* Botón comenzar */}
        <Pressable
          onPress={startGame}
          style={({ pressed }) => [
            styles.startButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.startButtonText}>¡COMENZAR!</Text>
          <ChevronRight size={23} color="#FFFFFF" />
        </Pressable>

        <Text style={styles.footer}>
          QUE GANE EL MEJOR CONOCEDOR DE MÚSICA ♡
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
      paddingTop: 10,
      paddingBottom: 30,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    backButton: {
      width: 43,
      height: 43,
      borderRadius: 15,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    headerBrand: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
    },
    brandText: {
      color: colors.text,
      fontSize: 11,
      fontWeight: '900',
      letterSpacing: 1,
    },
    hero: {
      alignItems: 'center',
      marginTop: 33,
      marginBottom: 30,
    },
    heroIcon: {
      width: 58,
      height: 58,
      borderRadius: 20,
      backgroundColor: colors.purple,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 17,
    },
    title: {
      color: colors.text,
      fontSize: 27,
      fontWeight: '900',
      textAlign: 'center',
      letterSpacing: -0.8,
    },
    description: {
      color: colors.secondary,
      fontSize: 13,
      lineHeight: 20,
      textAlign: 'center',
      marginTop: 10,
      maxWidth: 290,
    },
    counterContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 14,
    },
    counterTitle: {
      color: colors.text,
      fontSize: 16,
      fontWeight: '800',
    },
    counterSubtitle: {
      color: colors.secondary,
      fontSize: 11,
      marginTop: 3,
    },
    counterBadge: {
      flexDirection: 'row',
      alignItems: 'baseline',
      backgroundColor: colors.surface,
      paddingHorizontal: 14,
      paddingVertical: 7,
      borderRadius: 13,
      borderWidth: 1,
      borderColor: colors.border,
    },
    counterNumber: {
      color: colors.purple,
      fontSize: 21,
      fontWeight: '900',
    },
    counterTotal: {
      color: colors.secondary,
      fontSize: 12,
      fontWeight: '700',
    },
    playerList: {
      gap: 12,
    },
    playerCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 19,
      padding: 13,
      gap: 12,
    },
    playerAvatar: {
      width: 45,
      height: 45,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
    },
    playerAvatarText: {
      color: '#FFFFFF',
      fontSize: 19,
      fontWeight: '900',
    },
    playerInfo: {
      flex: 1,
      gap: 5,
    },
    playerLabel: {
      color: colors.secondary,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1,
    },
    nameInput: {
      color: colors.text,
      fontSize: 15,
      fontWeight: '700',
      padding: 0,
      minHeight: 25,
    },
    colorOptions: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginTop: 3,
      flexWrap: 'wrap',
    },
    colorOption: {
      width: 17,
      height: 17,
      borderRadius: 9,
    },
    selectedColor: {
      borderWidth: 2,
      borderColor: colors.text,
      transform: [{ scale: 1.2 }],
    },
    removeButton: {
      width: 32,
      height: 32,
      borderRadius: 11,
      alignItems: 'center',
      justifyContent: 'center',
    },
    disabledButton: {
      opacity: 0.4,
    },
    addButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      borderWidth: 1.5,
      borderStyle: 'dashed',
      borderColor: colors.purple,
      borderRadius: 17,
      padding: 14,
      marginTop: 15,
    },
    disabledAddButton: {
      opacity: 0.5,
    },
    addIcon: {
      width: 30,
      height: 30,
      borderRadius: 10,
      backgroundColor: colors.surface,
      alignItems: 'center',
      justifyContent: 'center',
    },
    addButtonText: {
      color: colors.purple,
      fontSize: 13,
      fontWeight: '800',
    },
    tipContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 9,
      marginTop: 22,
      marginBottom: 23,
      paddingHorizontal: 4,
    },
    tipDot: {
      width: 7,
      height: 7,
      borderRadius: 4,
      backgroundColor: colors.turquoise,
    },
    tipText: {
      color: colors.secondary,
      fontSize: 11,
      flex: 1,
      lineHeight: 17,
    },
    startButton: {
      minHeight: 62,
      backgroundColor: colors.purple,
      borderRadius: 19,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
    },
    startButtonText: {
      color: '#FFFFFF',
      fontSize: 17,
      fontWeight: '900',
      letterSpacing: 1,
    },
    pressed: {
      opacity: 0.8,
      transform: [{ scale: 0.98 }],
    },
    footer: {
      color: colors.secondary,
      fontSize: 9,
      fontWeight: '800',
      letterSpacing: 1,
      textAlign: 'center',
      marginTop: 22,
    },
  });
}
