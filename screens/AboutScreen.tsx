import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

interface AboutScreenProps {
  navigation: any;
}

export default function AboutScreen({ navigation }: AboutScreenProps) {
  const handleLogout = () => {
    navigation.navigate('Login');
  };

  const openWebsite = (url: string) => {
    Linking.openURL(url);
  };

  const contactInfo = [
    {
      icon: 'call',
      title: 'Hotline',
      value: '1900 1234',
      action: () => Linking.openURL('tel:19001234'),
    },
    {
      icon: 'mail',
      title: 'Email',
      value: 'support@holao.com',
      action: () => Linking.openURL('mailto:support@holao.com'),
    },
    {
      icon: 'globe',
      title: 'Website',
      value: 'www.holao.com',
      action: () => openWebsite('https://www.holao.com'),
    },
  ];

  const features = [
    'Theo dõi lịch uống thuốc',
    'Nhắc nhở khám định kỳ',
    'Ghi chép tình trạng sức khỏe',
    'Liên hệ bác sĩ trực tiếp',
    'Thông tin về bệnh ho lao',
    'Hỗ trợ 24/7',
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Giới thiệu</Text>
          <View style={styles.placeholder} />
        </View>

        {/* App Info */}
        <View style={styles.appInfoContainer}>
          <View style={styles.appIcon}>
            <Ionicons name="medical" size={60} color="#2E7D32" />
          </View>
          <Text style={styles.appName}>Ứng dụng điều trị bệnh ho lao</Text>
          <Text style={styles.appVersion}>Phiên bản 1.0.0</Text>
          <Text style={styles.appDescription}>
            Ứng dụng hỗ trợ bệnh nhân trong quá trình điều trị bệnh ho lao, 
            giúp theo dõi sức khỏe và quản lý lịch trình điều trị một cách hiệu quả.
          </Text>
        </View>

        {/* Features */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tính năng chính</Text>
          <View style={styles.featuresList}>
            {features.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Contact Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Thông tin liên hệ</Text>
          <View style={styles.contactList}>
            {contactInfo.map((contact, index) => (
              <TouchableOpacity
                key={index}
                style={styles.contactItem}
                onPress={contact.action}
              >
                <View style={styles.contactIcon}>
                  <Ionicons name={contact.icon as any} size={24} color="#2E7D32" />
                </View>
                <View style={styles.contactContent}>
                  <Text style={styles.contactTitle}>{contact.title}</Text>
                  <Text style={styles.contactValue}>{contact.value}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#666" />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* About Disease */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Về bệnh ho lao</Text>
          <View style={styles.diseaseInfo}>
            <Text style={styles.diseaseText}>
              Bệnh ho lao (tuberculosis) là một bệnh truyền nhiễm do vi khuẩn Mycobacterium tuberculosis gây ra. 
              Bệnh chủ yếu ảnh hưởng đến phổi nhưng cũng có thể ảnh hưởng đến các bộ phận khác của cơ thể.
            </Text>
            <Text style={styles.diseaseText}>
              Việc điều trị bệnh ho lao cần tuân thủ nghiêm ngặt phác đồ điều trị và uống thuốc đúng giờ, 
              đủ liều để đảm bảo hiệu quả và tránh kháng thuốc.
            </Text>
          </View>
        </View>

        {/* Privacy & Terms */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.linkItem}>
            <Ionicons name="shield-checkmark" size={20} color="#666" />
            <Text style={styles.linkText}>Chính sách bảo mật</Text>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkItem}>
            <Ionicons name="document-text" size={20} color="#666" />
            <Text style={styles.linkText}>Điều khoản sử dụng</Text>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <View style={styles.logoutContainer}>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="log-out" size={20} color="#F44336" />
            <Text style={styles.logoutText}>Đăng xuất</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © 2024 Ứng dụng điều trị bệnh ho lao. Tất cả quyền được bảo lưu.
          </Text>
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
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  placeholder: {
    width: 32,
  },
  appInfoContainer: {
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
  appIcon: {
    backgroundColor: '#E8F5E8',
    borderRadius: 50,
    padding: 20,
    marginBottom: 16,
  },
  appName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  appVersion: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  appDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  section: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 16,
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  featuresList: {
    gap: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 12,
  },
  contactList: {
    gap: 12,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8F5E8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  contactContent: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  contactValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  diseaseInfo: {
    gap: 12,
  },
  diseaseText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  linkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  linkText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
    flex: 1,
  },
  logoutContainer: {
    margin: 20,
  },
  logoutButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#F44336',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F44336',
    marginLeft: 8,
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});
