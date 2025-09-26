import React, { useState } from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface Report {
  id: string;
  title: string;
  location: string;
  date: string;
  description: string;
  status: "completed" | "in-progress" | "pending";
  authorityFeedback?: string;
  authority?: string;
  feedbackDate?: string;
  points: number;
}

const Screen = () => {
  const [activeTab, setActiveTab] = useState<"reports" | "rewards">("reports");
  const [totalPoints, setTotalPoints] = useState(1250);

  const mockReports: Report[] = [
    {
      id: "1",
      title: "Pothole on Main",
      location: "Street near Town Hall",
      date: "2024-03-10",
      description:
        "A large and deep pothole has formed on Main Street, creating a hazard for vehicles and cyclists. It is located directly in front of the old Town Hall building, causing significant inconvenience during peak hours.",
      status: "completed",
      authorityFeedback:
        "Our team successfully filled the pothole and repaved the section. The area is now safe for all commuters. Thank you for reporting!",
      authority: "Public Works Department",
      feedbackDate: "2024-03-15",
      points: 50,
    },
    {
      id: "2",
      title: "Excessive litter in Central Park",
      location: "Central Park",
      date: "2024-03-20",
      description:
        "The area around the children's playground in Central Park is covered with litter, including plastic bottles, food wrappers, and discarded masks.",
      status: "in-progress",
      points: 0,
    },
    {
      id: "3",
      title: "Broken traffic light",
      location: "Oak Street & 5th Avenue",
      date: "2024-03-18",
      description:
        "The traffic light at the intersection is malfunctioning, showing only red light in all directions.",
      status: "pending",
      points: 0,
    },
    {
      id: "4",
      title: "Illegal parking",
      location: "Market Square",
      date: "2024-03-22",
      description:
        "Vehicles are consistently parking in no-parking zones during business hours.",
      status: "completed",
      authorityFeedback:
        "Additional parking enforcement has been scheduled for the area. Thank you for your vigilance.",
      authority: "Traffic Police Department",
      feedbackDate: "2024-03-25",
      points: 25,
    },
  ];

  const rewards = [
    { id: "1", name: "$10 Coffee Shop Voucher", points: 500, claimed: false },
    { id: "2", name: "Movie Tickets (2)", points: 800, claimed: false },
    { id: "3", name: "Amazon Gift Card $25", points: 1200, claimed: false },
    { id: "4", name: "Local Restaurant Coupon", points: 300, claimed: true },
    { id: "5", name: "Public Transport Pass", points: 1000, claimed: false },
    { id: "6", name: "Shopping Mall Discount", points: 600, claimed: true },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "#4CAF50";
      case "in-progress":
        return "#FF9800";
      case "pending":
        return "#F44336";
      default:
        return "#757575";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed":
        return "Completed";
      case "in-progress":
        return "In Progress";
      case "pending":
        return "Pending";
      default:
        return status;
    }
  };

  const renderReportsTab = () => (
    <ScrollView style={styles.content}>
      {mockReports.map((report) => (
        <View key={report.id} style={styles.reportCard}>
          <View style={styles.reportHeader}>
            <Text style={styles.reportTitle}>{report.title}</Text>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: getStatusColor(report.status) },
              ]}
            >
              <Text style={styles.statusText}>
                {getStatusText(report.status)}
              </Text>
            </View>
          </View>

          <Text style={styles.reportLocation}>{report.location}</Text>
          <Text style={styles.reportDate}>{report.date}</Text>

          <Text style={styles.reportDescription}>{report.description}</Text>

          {report.status === "completed" && report.authorityFeedback && (
            <View style={styles.feedbackContainer}>
              <Text style={styles.feedbackTitle}>Authority Feedback:</Text>
              <Text style={styles.feedbackText}>
                {report.authorityFeedback}
              </Text>
              <Text style={styles.feedbackAuthority}>
                — {report.authority}, {report.feedbackDate}
              </Text>
            </View>
          )}

          {report.status === "in-progress" && (
            <View style={styles.inProgressContainer}>
              <Text style={styles.inProgressText}>[In Progress]</Text>
            </View>
          )}

          <View style={styles.pointsContainer}>
            <Text style={styles.pointsText}>+{report.points} points</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );

  const renderRewardsTab = () => (
    <ScrollView style={styles.content}>
      <View style={styles.pointsSummary}>
        <Text style={styles.totalPoints}>Total Points: {totalPoints}</Text>
        <Text style={styles.pointsSubtitle}>
          Earn more points by reporting issues
        </Text>
      </View>

      <Text style={styles.rewardsTitle}>Available Rewards</Text>

      {rewards.map((reward) => (
        <View
          key={reward.id}
          style={[
            styles.rewardCard,
            reward.claimed && styles.claimedRewardCard,
          ]}
        >
          <View style={styles.rewardInfo}>
            <Text style={styles.rewardName}>{reward.name}</Text>
            <Text style={styles.rewardPoints}>{reward.points} points</Text>
          </View>

          <TouchableOpacity
            style={[
              styles.claimButton,
              (reward.claimed || totalPoints < reward.points) &&
                styles.claimButtonDisabled,
            ]}
            disabled={reward.claimed || totalPoints < reward.points}
          >
            <Text style={styles.claimButtonText}>
              {reward.claimed
                ? "Claimed"
                : totalPoints < reward.points
                ? "Need More Points"
                : "Claim Reward"}
            </Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}></View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "reports" && styles.activeTab]}
          onPress={() => setActiveTab("reports")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "reports" && styles.activeTabText,
            ]}
          >
            My Reports
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === "rewards" && styles.activeTab]}
          onPress={() => setActiveTab("rewards")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "rewards" && styles.activeTabText,
            ]}
          >
            Rewards
          </Text>
        </TouchableOpacity>
      </View>
      <View style={{ marginBottom: 20 }}></View>

      {/* Content */}
      {activeTab === "reports" ? renderReportsTab() : renderRewardsTab()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: "center",
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: "#2196F3",
  },
  tabText: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
  },
  activeTabText: {
    color: "#2196F3",
    fontWeight: "600",
  },
  content: {
    flex: 1,
    padding: 16,
  },
  reportCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  reportHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  reportTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    flex: 1,
    marginRight: 10,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  reportLocation: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  reportDate: {
    fontSize: 12,
    color: "#999",
    marginBottom: 12,
  },
  reportDescription: {
    fontSize: 14,
    color: "#333",
    lineHeight: 20,
    marginBottom: 12,
  },
  feedbackContainer: {
    backgroundColor: "#f8f9fa",
    padding: 12,
    borderRadius: 6,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#4CAF50",
  },
  feedbackTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  feedbackText: {
    fontSize: 14,
    color: "#333",
    lineHeight: 20,
    marginBottom: 4,
  },
  feedbackAuthority: {
    fontSize: 12,
    color: "#666",
    fontStyle: "italic",
  },
  inProgressContainer: {
    backgroundColor: "#fff3e0",
    padding: 12,
    borderRadius: 6,
    marginBottom: 12,
  },
  inProgressText: {
    fontSize: 14,
    color: "#e65100",
    fontWeight: "500",
  },
  pointsContainer: {
    alignSelf: "flex-end",
    backgroundColor: "#e8f5e8",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  pointsText: {
    color: "#4CAF50",
    fontSize: 14,
    fontWeight: "600",
  },
  pointsSummary: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  totalPoints: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2196F3",
    marginBottom: 4,
  },
  pointsSubtitle: {
    fontSize: 14,
    color: "#666",
  },
  rewardsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  rewardCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  claimedRewardCard: {
    opacity: 0.6,
  },
  rewardInfo: {
    flex: 1,
  },
  rewardName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  rewardPoints: {
    fontSize: 14,
    color: "#2196F3",
    fontWeight: "500",
  },
  claimButton: {
    backgroundColor: "#2196F3",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  claimButtonDisabled: {
    backgroundColor: "#ccc",
  },
  claimButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
  footer: {
    padding: 16,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
    backgroundColor: "#fff",
  },
  footerText: {
    fontSize: 12,
    color: "#999",
  },
});

export default Screen;
