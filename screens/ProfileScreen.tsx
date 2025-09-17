import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

interface ProfileScreenProps {
  navigation: any;
}

export default function ProfileScreen({ navigation }: ProfileScreenProps) {
  const userInfo = {
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@example.com',
    phone: '0123456789',
    dateOfBirth: '01/01/1990',
    address: '123 Đường ABC, Quận XYZ, TP.HCM',
    medicalId: 'ML001234',
    diagnosis: 'Bệnh ho lao',
    treatmentStart: '01/12/2023',
  };

  const medicalHistory = [
    {
      date: '15/01/2024',
      type: 'Khám định kỳ',
      doctor: 'BS. Nguyễn Văn A',
      status: 'Hoàn thành',
      result: 'Tình trạng ổn định',
    },
    {
      date: '22/12/2023',
      type: 'Xét nghiệm',
      doctor: 'BS. Trần Thị B',
      status: 'Hoàn thành',
      result: 'Kết quả âm tính',
    },
    {
      date: '01/12/2023',
      type: 'Chẩn đoán ban đầu',
      doctor: 'BS. Lê Văn C',
      status: 'Hoàn thành',
      result: 'Chẩn đoán bệnh ho lao',
    },
  ];

  const medications = [
    {
      name: 'Isoniazid',
      dosage: '300mg',
      frequency: '1 lần/ngày',
      duration: '6 tháng',
      status: 'Đang dùng',
    },
    {
      name: 'Rifampin',
      dosage: '600mg',
      frequency: '1 lần/ngày',
      duration: '6 tháng',
      status: 'Đang dùng',
    },
    {
      name: 'Pyrazinamide',
      dosage: '1500mg',
      frequency: '1 lần/ngày',
      duration: '2 tháng',
      status: 'Đã hoàn thành',
    },
  ];

  const handleLogout = () => {
    Alert.alert(
      'Đăng xuất',
      'Bạn có chắc chắn muốn đăng xuất?',
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Đăng xuất',
          style: 'destructive',
          onPress: () => navigation.navigate('Login'),
        },
      ]
    );
  };

  const handleEditProfile = () => {
    Alert.alert('Thông báo', 'Tính năng chỉnh sửa hồ sơ sẽ được cập nhật trong phiên bản tiếp theo');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Hồ sơ cá nhân</Text>
          <TouchableOpacity onPress={handleEditProfile} style={styles.editButton}>
            <Ionicons name="create-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* User Info Card */}
        <View style={styles.userCard}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={50} color="#2E7D32" />
          </View>
          <Text style={styles.userName}>{userInfo.name}</Text>
          <Text style={styles.userEmail}>{userInfo.email}</Text>
          <Text style={styles.medicalId}>Mã bệnh nhân: {userInfo.medicalId}</Text>
        </View>

        {/* Personal Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Thông tin cá nhân</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoItem}>
              <Ionicons name="call" size={20} color="#2E7D32" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Số điện thoại</Text>
                <Text style={styles.infoValue}>{userInfo.phone}</Text>
              </View>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="calendar" size={20} color="#2E7D32" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Ngày sinh</Text>
                <Text style={styles.infoValue}>{userInfo.dateOfBirth}</Text>
              </View>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="location" size={20} color="#2E7D32" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Địa chỉ</Text>
                <Text style={styles.infoValue}>{userInfo.address}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Medical Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Thông tin y tế</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoItem}>
              <Ionicons name="medical" size={20} color="#2E7D32" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Chẩn đoán</Text>
                <Text style={styles.infoValue}>{userInfo.diagnosis}</Text>
              </View>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="time" size={20} color="#2E7D32" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Bắt đầu điều trị</Text>
                <Text style={styles.infoValue}>{userInfo.treatmentStart}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Medical History */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Lịch sử khám bệnh</Text>
          {medicalHistory.map((record, index) => (
            <View key={index} style={styles.historyCard}>
              <View style={styles.historyHeader}>
                <Text style={styles.historyDate}>{record.date}</Text>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>{record.status}</Text>
                </View>
              </View>
              <Text style={styles.historyType}>{record.type}</Text>
              <Text style={styles.historyDoctor}>Bác sĩ: {record.doctor}</Text>
              <Text style={styles.historyResult}>Kết quả: {record.result}</Text>
            </View>
          ))}
        </View>

        {/* Current Medications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Thuốc đang sử dụng</Text>
          {medications.map((medication, index) => (
            <View key={index} style={styles.medicationCard}>
              <View style={styles.medicationHeader}>
                <Text style={styles.medicationName}>{medication.name}</Text>
                <View
                  style={[
                    styles.medicationStatus,
                    {
                      backgroundColor:
                        medication.status === 'Đang dùng' ? '#4CAF50' : '#9E9E9E',
                    },
                  ]}
                >
                  <Text style={styles.medicationStatusText}>
                    {medication.status}
                  </Text>
                </View>
              </View>
              <View style={styles.medicationDetails}>
                <Text style={styles.medicationDetail}>
                  Liều lượng: {medication.dosage}
                </Text>
                <Text style={styles.medicationDetail}>
                  Tần suất: {medication.frequency}
                </Text>
                <Text style={styles.medicationDetail}>
                  Thời gian: {medication.duration}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Action Buttons */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="document-text" size={20} color="#2E7D32" />
            <Text style={styles.actionButtonText}>Tải hồ sơ y tế</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="call" size={20} color="#2196F3" />
            <Text style={styles.actionButtonText}>Liên hệ bác sĩ</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="log-out" size={20} color="#F44336" />
            <Text style={styles.logoutButtonText}>Đăng xuất</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  editButton: {
    padding: 4,
  },
  userCard: {
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  avatar: {
    backgroundColor: '#E8F5E8',
    borderRadius: 50,
    padding: 20,
    marginBottom: 16,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  userEmail: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  medicalId: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: 'bold',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  infoContent: {
    marginLeft: 12,
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  historyCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  historyDate: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  statusBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: 'bold',
  },
  historyType: {
    fontSize: 16,
    color: '#2E7D32',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  historyDoctor: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  historyResult: {
    fontSize: 14,
    color: '#333',
  },
  medicationCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  medicationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  medicationName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  medicationStatus: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  medicationStatusText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: 'bold',
  },
  medicationDetails: {
    gap: 4,
  },
  medicationDetail: {
    fontSize: 14,
    color: '#666',
  },
  actionButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  actionButtonText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
    fontWeight: '500',
  },
  logoutButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F44336',
  },
  logoutButtonText: {
    fontSize: 16,
    color: '#F44336',
    marginLeft: 12,
    fontWeight: 'bold',
  },
});
