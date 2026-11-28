import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing } from '../theme';

export default function HomeScreen() {
  const isDarkMode = useColorScheme() === 'dark';
  const palette = colors[isDarkMode ? 'dark' : 'light'];

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: palette.background }]}
    >
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text
          accessibilityRole="header"
          style={[styles.title, { color: palette.text }]}
        >
          FrameTown
        </Text>
        <Text style={[styles.subtitle, { color: palette.secondaryText }]}>
          A calmer home for your photo backups.
        </Text>
        <View
          style={[
            styles.card,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <Text style={[styles.label, { color: palette.accent }]}>
            Not connected
          </Text>
          <Text style={[styles.body, { color: palette.text }]}>
            Google account connection and photo backup are not set up yet.
          </Text>
          <Text style={[styles.body, { color: palette.secondaryText }]}>
            Your photos stay on your phone. Nothing is being uploaded or
            deleted.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    padding: spacing.large,
    paddingTop: spacing.extraLarge,
    gap: spacing.medium,
  },
  title: { fontSize: 32, fontWeight: '700' },
  subtitle: { fontSize: 18, lineHeight: 28 },
  card: {
    marginTop: spacing.medium,
    padding: spacing.large,
    borderWidth: 1,
    borderRadius: 16,
    gap: spacing.medium,
  },
  label: { fontSize: 16, fontWeight: '600' },
  body: { fontSize: 16, lineHeight: 26 },
});
