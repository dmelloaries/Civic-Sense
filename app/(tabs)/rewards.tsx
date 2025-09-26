import { LogoutButton } from "@/components/LogoutButton";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

// Mock data for badges
const badges = [
  {
    id: 1,
    name: "Eco-Champion",
    level: "Level 3",
    icon: "🌱",
    color: "#4CAF50",
    description: "Reported eco-friendly violations",
  },
  {
    id: 2,
    name: "Community Leader",
    level: "Master",
    icon: "📢",
    color: "#2196F3",
    description: "Active community participation",
  },
  {
    id: 3,
    name: "Problem Solver",
    level: "Expert",
    icon: "⚡",
    color: "#FF9800",
    description: "Quick issue resolution",
  },
  {
    id: 4,
    name: "Quality Reporter",
    level: "Level 2",
    icon: "🎯",
    color: "#9C27B0",
    description: "High-quality reports",
  },
];

// Mock data for top contributors
const topContributors = [
  {
    id: 1,
    name: "Alice Johnson",
    points: 9870,
    avatar: "👩‍💼",
    rank: 1,
  },
  {
    id: 2,
    name: "Bob Williams",
    points: 9120,
    avatar: "👨‍🔧",
    rank: 2,
  },
  {
    id: 3,
    name: "Sarah Chen",
    points: 8950,
    avatar: "👩‍🎓",
    rank: 3,
  },
  {
    id: 4,
    name: "Mike Davis",
    points: 8100,
    avatar: "👨‍💻",
    rank: 4,
  },
];

const ProgressBar = ({ current, total, color = "#4CAF50" }) => {
  const percentage = (current / total) * 100;

  return (
    <View style={styles.progressBarContainer}>
      <View style={styles.progressBarBackground}>
        <View
          style={[
            styles.progressBarFill,
            { width: `${percentage}%`, backgroundColor: color },
          ]}
        />
      </View>
    </View>
  );
};

const BadgeCard = ({ badge }) => (
  <View style={styles.badgeCard}>
    <View style={[styles.badgeIcon, { backgroundColor: badge.color + "20" }]}>
      <Text style={styles.badgeEmoji}>{badge.icon}</Text>
    </View>
    <Text style={styles.badgeName}>{badge.name}</Text>
    <Text style={styles.badgeLevel}>{badge.level}</Text>
  </View>
);

const ContributorRow = ({ contributor }) => (
  <View style={styles.contributorRow}>
    <View style={styles.contributorLeft}>
      <View style={styles.rankBadge}>
        <Text style={styles.rankText}>{contributor.rank}</Text>
      </View>
      <View style={styles.avatarContainer}>
        <Text style={styles.avatar}>{contributor.avatar}</Text>
      </View>
      <Text style={styles.contributorName}>{contributor.name}</Text>
    </View>
    <Text style={styles.contributorPoints}>
      {contributor.points.toLocaleString()} pts
    </Text>
  </View>
);

export default function RewardsScreen() {
  const currentPoints = 8450;
  const nextTierPoints = 10000;
  const pointsToNext = nextTierPoints - currentPoints;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}></View>
        <View
          style={{ marginTop: "auto", padding: 20, justifyContent: "flex-end" }}
        >
          <LogoutButton />
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileHeader}>
            <View style={styles.profileAvatar}>
              <Ionicons name="person" size={24} color="#fff" />
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileTitle}>CivicSense Explorer</Text>
              <Text style={styles.profileSubtitle}>Level Gold Contributor</Text>
            </View>
            <View style={styles.tierBadge}>
              <Text style={styles.tierText}>Tier Gold</Text>
            </View>
          </View>

          <View style={styles.pointsSection}>
            <Text style={styles.pointsLabel}>Total Points</Text>
            <Text style={styles.pointsValue}>
              {currentPoints.toLocaleString()}
            </Text>

            <ProgressBar current={currentPoints} total={nextTierPoints} />

            <Text style={styles.progressText}>
              Earn {pointsToNext.toLocaleString()} more points for Platinum
              Tier!
            </Text>
          </View>
        </View>

        {/* Your Badges */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Badges</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.badgesContainer}
          >
            {badges.map((badge) => (
              <BadgeCard key={badge.id} badge={badge} />
            ))}
          </ScrollView>
        </View>

        {/* Top Contributors */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Contributors</Text>
          <Text style={styles.sectionSubtitle}>
            See who's making the biggest impact!
          </Text>

          <View style={styles.contributorsContainer}>
            {topContributors.map((contributor) => (
              <ContributorRow key={contributor.id} contributor={contributor} />
            ))}
          </View>
        </View>

        {/* Achievement Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Impact</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Ionicons name="flag" size={24} color="#FF5722" />
              <Text style={styles.statNumber}>47</Text>
              <Text style={styles.statLabel}>Reports Filed</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
              <Text style={styles.statNumber}>39</Text>
              <Text style={styles.statLabel}>Issues Resolved</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="people" size={24} color="#2196F3" />
              <Text style={styles.statNumber}>156</Text>
              <Text style={styles.statLabel}>Community Helps</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="star" size={24} color="#FF9800" />
              <Text style={styles.statNumber}>4.8</Text>
              <Text style={styles.statLabel}>Avg Rating</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 60,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#212529",
    textAlign: "center",
  },
  profileCard: {
    backgroundColor: "#fff",
    margin: 16,
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  profileAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#343a40",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  profileInfo: {
    flex: 1,
  },
  profileTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#212529",
    marginBottom: 4,
  },
  profileSubtitle: {
    fontSize: 14,
    color: "#6c757d",
  },
  tierBadge: {
    backgroundColor: "#ffd700",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tierText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#b8860b",
  },
  pointsSection: {
    alignItems: "center",
  },
  pointsLabel: {
    fontSize: 14,
    color: "#6c757d",
    marginBottom: 4,
  },
  pointsValue: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#212529",
    marginBottom: 16,
  },
  progressBarContainer: {
    width: "100%",
    marginBottom: 12,
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: "#e9ecef",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: "#6c757d",
    marginBottom: 16,
    textAlign: "center",
  },
  progressButton: {
    paddingVertical: 8,
  },
  progressButtonText: {
    fontSize: 14,
    color: "#007bff",
    fontWeight: "500",
  },
  section: {
    backgroundColor: "#fff",
    margin: 16,
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#212529",
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: "#6c757d",
    marginBottom: 16,
  },
  badgesContainer: {
    paddingHorizontal: 4,
  },
  badgeCard: {
    alignItems: "center",
    marginRight: 16,
    width: 80,
  },
  badgeIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  badgeEmoji: {
    fontSize: 24,
  },
  badgeName: {
    fontSize: 12,
    fontWeight: "600",
    color: "#212529",
    textAlign: "center",
    marginBottom: 2,
  },
  badgeLevel: {
    fontSize: 10,
    color: "#6c757d",
    textAlign: "center",
  },
  contributorsContainer: {
    gap: 12,
  },
  contributorRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  contributorLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  rankBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#007bff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  rankText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#fff",
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f8f9fa",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatar: {
    fontSize: 20,
  },
  contributorName: {
    fontSize: 16,
    fontWeight: "500",
    color: "#212529",
    flex: 1,
  },
  contributorPoints: {
    fontSize: 16,
    fontWeight: "600",
    color: "#28a745",
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: "#f8f9fa",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#212529",
    marginVertical: 8,
  },
  statLabel: {
    fontSize: 12,
    color: "#6c757d",
    textAlign: "center",
  },
});
