import { Link, router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import AnnouncementPanel from '@/components/AnnouncementPanel';
import SectionHeading from '@/components/SectionHeading';

export default function HomeScreen() {
  return (
    <View style={styles.screen}>
      <SectionHeading
        title="Campus Connect"
        subtitle="One campus. Connected students."
      />

      <Link href="/profile" asChild>
        <Pressable style={styles.profileButton}>
          <Text style={styles.profileButtonText}>Open Student Profile</Text>
        </Pressable>
      </Link>

      <AnnouncementPanel
        onSelectAnnouncement={announcement => {
          router.push({
            pathname: '/announcements/[id]',
            params: { id: announcement.id },
          });
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F4F7FB',
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 24,
  },
  profileButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#174A7E',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  profileButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
