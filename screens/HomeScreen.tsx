import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

interface HomeScreenProps {
  navigation: any;
}

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const features = [
    {
      id: 1,
      title: 'Thông tin bệnh',
      description: 'Tìm hiểu về bệnh ho lao và cách phòng ngừa',
      icon: 'information-circle',
      color: '#4CAF50',
    },
    {
      id: 2,
      title: 'Lịch khám',
      description: 'Quản lý lịch khám và nhắc nhở uống thuốc',
      icon: 'calendar',
      color: '#2196F3',
    },
    {
      id: 3,
      title: 'Theo dõi sức khỏe',
      description: 'Ghi chép và theo dõi tình trạng sức khỏe',
      icon: 'heart',
      color: '#FF9800',
    },
    {
      id: 4,
      title: 'Hỗ trợ y tế',
      description: 'Liên hệ với bác sĩ và nhận tư vấn',
      icon: 'call',
      color: '#9C27B0',
    },
  ];

  const quickStats = [
    { label: 'Ngày điều trị', value: '15', unit: 'ngày' },
    { label: 'Lần khám', value: '3', unit: 'lần' },
    { label: 'Thuốc còn lại', value: '12', unit: 'viên' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.greeting}>Xin chào!</Text>
              <Text style={styles.userName}>Nguyễn Văn A</Text>
            </View>
            <TouchableOpacity
              style={styles.profileButton}
              onPress={() => navigation.navigate('About')}
            >
              <Ionicons name="person-circle" size={40} color="#2E7D32" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <Text style={styles.sectionTitle}>Thống kê nhanh</Text>
          <View style={styles.statsRow}>
            {quickStats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statUnit}>{stat.unit}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Features Grid */}
        <View style={styles.featuresContainer}>
          <Text style={styles.sectionTitle}>Tính năng chính</Text>
          <View style={styles.featuresGrid}>
            {features.map((feature) => (
              <TouchableOpacity
                key={feature.id}
                style={[styles.featureCard, { backgroundColor: feature.color }]}
                onPress={() => {
                  // Handle feature navigation
                  console.log(`Navigate to ${feature.title}`);
                }}
              >
                <Ionicons name={feature.icon as any} size={30} color="#fff" />
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Health Tips */}
        <View style={styles.tipsContainer}>
          <Text style={styles.sectionTitle}>Lời khuyên sức khỏe</Text>
          <View style={styles.tipCard}>
            <Ionicons name="bulb" size={24} color="#FFC107" />
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>Uống thuốc đúng giờ</Text>
              <Text style={styles.tipText}>
                Nhớ uống thuốc theo đúng lịch trình để đảm bảo hiệu quả điều trị tốt nhất.
              </Text>
            </View>
          </View>
          <View style={styles.tipCard}>
            <Ionicons name="restaurant" size={24} color="#4CAF50" />
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>Ăn uống đầy đủ</Text>
              <Text style={styles.tipText}>
                Bổ sung đầy đủ chất dinh dưỡng để tăng cường sức đề kháng.
              </Text>
            </View>
          </View>
        </View>

        {/* Emergency Contact */}
        <View style={styles.emergencyContainer}>
          <TouchableOpacity style={styles.emergencyButton}>
            <Ionicons name="call" size={24} color="#fff" />
            <Text style={styles.emergencyText}>Liên hệ khẩn cấp</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#2E7D32',
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 16,
    color: '#E8F5E8',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 4,
  },
  profileButton: {
    padding: 4,
  },
  statsContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  statUnit: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
  },
  featuresContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureCard: {
    width: (width - 60) / 2,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 12,
    marginBottom: 8,
    textAlign: 'center',
  },
  featureDescription: {
    fontSize: 12,
    color: '#fff',
    textAlign: 'center',
    opacity: 0.9,
  },
  tipsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  tipCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  tipContent: {
    flex: 1,
    marginLeft: 12,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  tipText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  emergencyContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  emergencyButton: {
    backgroundColor: '#F44336',
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  emergencyText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
