
import { useColorScheme, StyleSheet, View, Text, Pressable, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Disc3, Music2, Users, BookOpen, Info, Sparkles, ChevronRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const palette = {
  light: {
    background: '#FFF9F0',
    surface: '#FFFFFF',
    text: '#28243A',
    secondary: '#777386',
    border: '#EEE8E0',
    coral: '#FF6B6B',
    purple: '#8B5CF6',
    yellow: '#FFC857',
    turquoise: '#35C9B5',
  },
  dark: {
    background: '#171522',
    surface: '#242132',
    text: '#F8F5FF',
    secondary: '#B5AEC7',
    border: '#383449',
    coral: '#FF7777',
    purple: '#A78BFA',
    yellow: '#FFD477',
    turquoise: '#50DCC7',
  },
};

export default function HomeScreen() {
  const scheme = useColorScheme();
  const colors = palette[scheme === 'dark' ? 'dark' : 'light'];
  const router = useRouter();

  const showComingSoon = () => {
    router.push('/setup');
  };

  const styles = createStyles(colors);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Encabezado */}
        <View style={styles.header}>
          <View style={styles.brand}>
            <View style={styles.brandIcon}>
              <Disc3 size={25} color="#FFFFFF" strokeWidth={2.2} />
            </View>
            <Text style={styles.brandName}>MOSHI-MOSHI</Text>
          </View>

          <View style={styles.headerTag}>
            <Sparkles size={14} color={colors.purple} />
            <Text style={styles.headerTagText}>MUSIC PARTY</Text>
          </View>
        </View>

        {/* Presentación */}
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>¡QUE COMIENCE LA MÚSICA!</Text>

          <Text style={styles.title}>
            ¿Qué tan bien{'\n'}conoces la música?
          </Text>

          <Text style={styles.description}>
            Escucha, recuerda y coloca cada canción
            en el momento correcto de la historia.
          </Text>
        </View>

        {/* Ilustración del disco */}
        <View style={styles.discArea}>
          <View style={styles.discDecorationOne} />
          <View style={styles.discDecorationTwo} />

          <View style={styles.disc}>
            <View style={styles.discRing}>
              <View style={styles.discRingInner}>
                <View style={styles.discCenter}>
                  <Music2 size={34} color="#FFFFFF" strokeWidth={2} />
                </View>
              </View>
            </View>
          </View>

          <View style={styles.floatingNote}>
            <Music2 size={22} color="#FFFFFF" />
          </View>

          <View style={styles.floatingSparkle}>
            <Sparkles size={22} color={colors.purple} />
          </View>
        </View>

        {/* Botón principal */}
        <Pressable
          onPress={showComingSoon}
          style={({ pressed }) => [
            styles.playButton,
            pressed && styles.pressed,
          ]}
        >
          <View style={styles.playButtonIcon}>
            <Disc3 size={25} color="#FFFFFF" />
          </View>

          <View style={styles.playButtonTextContainer}>
            <Text style={styles.playButtonTitle}>¡JUGAR!</Text>
            <Text style={styles.playButtonSubtitle}>Comenzar una partida</Text>
          </View>

          <ChevronRight size={25} color="#FFFFFF" />
        </Pressable>

        {/* Información de la partida */}
        <View style={styles.infoRow}>
          <Users size={17} color={colors.secondary} />
          <Text style={styles.infoText}>2 a 8 jugadores</Text>
          <View style={styles.infoDot} />
          <Text style={styles.infoText}>Un solo dispositivo</Text>
        </View>

        {/* Accesos secundarios */}
        <View style={styles.secondaryGrid}>
          <Pressable
            onPress={() =>
              Alert.alert('Reglas del juego', 'Aquí encontrarás las reglas de Moshi-Moshi Disc.')
            }
            style={({ pressed }) => [
              styles.secondaryCard,
              styles.rulesCard,
              pressed && styles.pressed,
            ]}
          >
            <View style={[styles.secondaryIcon, { backgroundColor: colors.coral }]}>
              <BookOpen size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.secondaryTitle}>Reglas</Text>
            <Text style={styles.secondaryDescription}>
              Aprende a jugar
            </Text>
          </Pressable>

          <Pressable
            onPress={() =>
              Alert.alert('Moshi-Moshi Disc', '¡Un juego para compartir música y buenos momentos!')
            }
            style={({ pressed }) => [
              styles.secondaryCard,
              styles.aboutCard,
              pressed && styles.pressed,
            ]}
          >
            <View style={[styles.secondaryIcon, { backgroundColor: colors.turquoise }]}>
              <Info size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.secondaryTitle}>Acerca de</Text>
            <Text style={styles.secondaryDescription}>
              Conoce el proyecto
            </Text>
          </Pressable>
        </View>

        {/* Pie */}
        <Text style={styles.footer}>MADE FOR MUSIC LOVERS ♡</Text>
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
    scrollContent: {
      flexGrow: 1,
      paddingHorizontal: 25,
      paddingTop: 12,
      paddingBottom: 28,
      alignItems: 'center',
    },
    header: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    brand: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 9,
    },
    brandIcon: {
      width: 39,
      height: 39,
      borderRadius: 13,
      backgroundColor: colors.purple,
      alignItems: 'center',
      justifyContent: 'center',
    },
    brandName: {
      color: colors.text,
      fontSize: 14,
      fontWeight: '900',
      letterSpacing: 1.1,
    },
    headerTag: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      backgroundColor: colors.surface,
      paddingHorizontal: 10,
      paddingVertical: 7,
      borderRadius: 20,
    },
    headerTagText: {
      color: colors.purple,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 0.8,
    },
    hero: {
      width: '100%',
      alignItems: 'center',
      marginTop: 43,
    },
    eyebrow: {
      color: colors.coral,
      fontSize: 11,
      fontWeight: '900',
      letterSpacing: 1.8,
      marginBottom: 13,
    },
    title: {
      color: colors.text,
      fontSize: 34,
      lineHeight: 40,
      fontWeight: '900',
      textAlign: 'center',
      letterSpacing: -1.2,
    },
    description: {
      color: colors.secondary,
      fontSize: 14,
      lineHeight: 21,
      textAlign: 'center',
      marginTop: 13,
      maxWidth: 290,
    },
    discArea: {
      width: 250,
      height: 235,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 13,
      marginBottom: 12,
    },
    discDecorationOne: {
      position: 'absolute',
      width: 205,
      height: 205,
      borderRadius: 103,
      backgroundColor: colors.yellow,
      opacity: 0.24,
      transform: [{ translateX: -12 }, { translateY: 8 }],
    },
    discDecorationTwo: {
      position: 'absolute',
      width: 180,
      height: 180,
      borderRadius: 90,
      backgroundColor: colors.turquoise,
      opacity: 0.18,
      transform: [{ translateX: 18 }, { translateY: -8 }],
    },
    disc: {
      width: 180,
      height: 180,
      borderRadius: 90,
      backgroundColor: '#292535',
      alignItems: 'center',
      justifyContent: 'center',
      elevation: 12,
      shadowColor: '#000000',
      shadowOpacity: 0.2,
      shadowRadius: 15,
      shadowOffset: { width: 0, height: 8 },
    },
    discRing: {
      width: 150,
      height: 150,
      borderRadius: 75,
      borderWidth: 1,
      borderColor: '#5A5367',
      alignItems: 'center',
      justifyContent: 'center',
    },
    discRingInner: {
      width: 112,
      height: 112,
      borderRadius: 56,
      borderWidth: 1,
      borderColor: '#5A5367',
      alignItems: 'center',
      justifyContent: 'center',
    },
    discCenter: {
      width: 72,
      height: 72,
      borderRadius: 36,
      backgroundColor: colors.coral,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 5,
      borderColor: '#F9C5B7',
    },
    floatingNote: {
      position: 'absolute',
      top: 26,
      right: 19,
      width: 45,
      height: 45,
      borderRadius: 15,
      backgroundColor: colors.coral,
      alignItems: 'center',
      justifyContent: 'center',
      transform: [{ rotate: '12deg' }],
    },
    floatingSparkle: {
      position: 'absolute',
      bottom: 30,
      left: 17,
    },
    playButton: {
      width: '100%',
      minHeight: 78,
      borderRadius: 22,
      backgroundColor: colors.purple,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 17,
      gap: 13,
      elevation: 5,
      shadowColor: colors.purple,
      shadowOpacity: 0.25,
      shadowRadius: 9,
      shadowOffset: { width: 0, height: 5 },
    },
    playButtonIcon: {
      width: 45,
      height: 45,
      borderRadius: 15,
      backgroundColor: 'rgba(255,255,255,0.2)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    playButtonTextContainer: {
      flex: 1,
    },
    playButtonTitle: {
      color: '#FFFFFF',
      fontSize: 19,
      fontWeight: '900',
      letterSpacing: 1,
    },
    playButtonSubtitle: {
      color: '#F0E9FF',
      fontSize: 11,
      marginTop: 2,
    },
    infoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      marginTop: 17,
      marginBottom: 27,
      flexWrap: 'wrap',
    },
    infoText: {
      color: colors.secondary,
      fontSize: 11,
      fontWeight: '600',
    },
    infoDot: {
      width: 4,
      height: 4,
      borderRadius: 2,
      backgroundColor: colors.secondary,
      marginHorizontal: 2,
    },
    secondaryGrid: {
      width: '100%',
      flexDirection: 'row',
      gap: 13,
    },
    secondaryCard: {
      flex: 1,
      minHeight: 125,
      borderRadius: 20,
      padding: 15,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    rulesCard: {},
    aboutCard: {},
    secondaryIcon: {
      width: 39,
      height: 39,
      borderRadius: 13,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 11,
    },
    secondaryTitle: {
      color: colors.text,
      fontSize: 14,
      fontWeight: '800',
    },
    secondaryDescription: {
      color: colors.secondary,
      fontSize: 10,
      marginTop: 4,
    },
    footer: {
      color: colors.secondary,
      fontSize: 9,
      fontWeight: '800',
      letterSpacing: 1.5,
      marginTop: 28,
    },
    pressed: {
      opacity: 0.78,
      transform: [{ scale: 0.98 }],
    },
  });
}
