import { StatusBar } from 'expo-status-bar';
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type WifiSpot = {
  id: string;
  name: string;
  venue: string;
  distance: number;
  speed: string;
  openHours: string;
  note: string;
  verified: boolean;
  color: string;
};

const spots: WifiSpot[] = [
  {
    id: 'cafe-lat',
    name: 'LAT Coffee & Tea',
    venue: '12 Nguyễn Huệ',
    distance: 120,
    speed: 'Ổn định · 5 GHz',
    openHours: '07:00 – 22:00',
    note: 'Hỏi nhân viên trước khi kết nối. Mạng dành cho khách tại quán.',
    verified: true,
    color: '#E2F5EA',
  },
  {
    id: 'studio-26',
    name: 'Studio 26',
    venue: '26 Lê Lợi',
    distance: 340,
    speed: 'Nhanh · 5 GHz',
    openHours: '09:00 – 21:00',
    note: 'Chỉ chia sẻ cho khách đã đăng ký workshop.',
    verified: true,
    color: '#FFF0D8',
  },
  {
    id: 'workhub',
    name: 'WorkHub Central',
    venue: 'Tầng 4, 88 Pasteur',
    distance: 680,
    speed: 'Ổn định · 2.4 GHz',
    openHours: '08:00 – 18:00',
    note: 'Mạng khách. Có thể cần xác nhận tại quầy lễ tân.',
    verified: false,
    color: '#E7E8FF',
  },
];

const formatDistance = (distance: number) =>
  distance < 1000 ? `${distance} m` : `${(distance / 1000).toFixed(1)} km`;

export default function App() {
  const [selected, setSelected] = useState<WifiSpot | null>(null);
  const [maxDistance, setMaxDistance] = useState(1000);
  const [requested, setRequested] = useState<string[]>([]);

  const visibleSpots = useMemo(
    () => spots.filter((spot) => spot.distance <= maxDistance),
    [maxDistance],
  );

  const handleRequest = (spotId: string) => {
    setRequested((current) =>
      current.includes(spotId) ? current : [...current, spotId],
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>CHỈA SẺ</Text>
            <Text style={styles.title}>Wi‑Fi quanh bạn</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>TB</Text>
          </View>
        </View>

        <View style={styles.locationCard}>
          <View style={styles.locationIcon}>
            <Text style={styles.locationIconText}>⌖</Text>
          </View>
          <View style={styles.locationCopy}>
            <Text style={styles.locationTitle}>Đang tìm quanh vị trí hiện tại</Text>
            <Text style={styles.locationSubtitle}>Cập nhật vừa xong · quyền vị trí đang bật</Text>
          </View>
          <View style={styles.liveDot} />
        </View>

        <View style={styles.filterRow}>
          <Text style={styles.resultCount}>{visibleSpots.length} điểm đã xác minh</Text>
          <View style={styles.segmented}>
            {[300, 1000].map((distance) => (
              <Pressable
                key={distance}
                onPress={() => setMaxDistance(distance)}
                style={[styles.segment, maxDistance === distance && styles.segmentActive]}
              >
                <Text style={[styles.segmentText, maxDistance === distance && styles.segmentTextActive]}>
                  {distance === 300 ? '300 m' : '1 km'}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <FlatList
          data={visibleSpots}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <Pressable style={styles.spotCard} onPress={() => setSelected(item)}>
              <View style={[styles.spotIcon, { backgroundColor: item.color }]}>
                <Text style={styles.wifiGlyph}>⌁</Text>
              </View>
              <View style={styles.spotBody}>
                <View style={styles.spotTitleRow}>
                  <Text style={styles.spotName} numberOfLines={1}>{item.name}</Text>
                  {item.verified && <Text style={styles.check}>✓</Text>}
                </View>
                <Text style={styles.venue}>{item.venue}</Text>
                <View style={styles.metaRow}>
                  <Text style={styles.distance}>{formatDistance(item.distance)}</Text>
                  <Text style={styles.metaDot}>•</Text>
                  <Text style={styles.meta}>{item.speed}</Text>
                </View>
              </View>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          )}
          ListFooterComponent={
            <View style={styles.footerNote}>
              <Text style={styles.footerIcon}>🔒</Text>
              <Text style={styles.footerText}>
                Chỉa Sẻ không công khai mật khẩu. Bạn chỉ nhận thông tin kết nối sau khi chủ mạng đồng ý.
              </Text>
            </View>
          }
        />

        <Modal visible={Boolean(selected)} transparent animationType="slide" onRequestClose={() => setSelected(null)}>
          <View style={styles.modalBackdrop}>
            <View style={styles.modalCard}>
              <View style={styles.modalHandle} />
              {selected && (
                <>
                  <View style={styles.modalHeadingRow}>
                    <View style={[styles.modalIcon, { backgroundColor: selected.color }]}>
                      <Text style={styles.wifiGlyph}>⌁</Text>
                    </View>
                    <View style={styles.modalHeadingCopy}>
                      <Text style={styles.modalTitle}>{selected.name}</Text>
                      <Text style={styles.modalVenue}>{selected.venue} · {formatDistance(selected.distance)}</Text>
                    </View>
                  </View>
                  <View style={styles.detailBox}>
                    <Text style={styles.detailLabel}>TÌNH TRẠNG</Text>
                    <Text style={styles.detailValue}>{selected.verified ? 'Đã xác minh bởi chủ mạng' : 'Đang chờ xác minh'}</Text>
                    <Text style={styles.detailLabel}>GHI CHÚ</Text>
                    <Text style={styles.detailValue}>{selected.note}</Text>
                    <Text style={styles.detailLabel}>GIỜ HOẠT ĐỘNG</Text>
                    <Text style={styles.detailValue}>{selected.openHours}</Text>
                  </View>
                  <Text style={styles.consentText}>
                    Gửi yêu cầu để chủ mạng xác nhận quyền truy cập. Mật khẩu không được lưu công khai trên GitHub.
                  </Text>
                  <Pressable
                    style={[styles.primaryButton, requested.includes(selected.id) && styles.primaryButtonDone]}
                    onPress={() => handleRequest(selected.id)}
                  >
                    <Text style={styles.primaryButtonText}>
                      {requested.includes(selected.id) ? 'Đã gửi yêu cầu' : 'Yêu cầu quyền truy cập'}
                    </Text>
                  </Pressable>
                  <Pressable style={styles.closeButton} onPress={() => setSelected(null)}>
                    <Text style={styles.closeButtonText}>Đóng</Text>
                  </Pressable>
                </>
              )}
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F8F5' },
  container: { flex: 1, paddingHorizontal: 20 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 18, paddingBottom: 22 },
  eyebrow: { color: '#56856B', fontSize: 12, fontWeight: '800', letterSpacing: 2.5 },
  title: { color: '#16261D', fontSize: 28, fontWeight: '800', marginTop: 5 },
  avatar: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#D8EBDD', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#356B4A', fontWeight: '800' },
  locationCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#EAF4EC', borderRadius: 18, padding: 13, marginBottom: 24 },
  locationIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: '#CDE8D4', alignItems: 'center', justifyContent: 'center' },
  locationIconText: { color: '#35724B', fontSize: 25, lineHeight: 27 },
  locationCopy: { flex: 1, marginLeft: 11 },
  locationTitle: { color: '#234832', fontSize: 13, fontWeight: '700' },
  locationSubtitle: { color: '#6A8873', fontSize: 11, marginTop: 3 },
  liveDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: '#3DB66B', marginRight: 4 },
  filterRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 13 },
  resultCount: { color: '#53635A', fontSize: 13, fontWeight: '700' },
  segmented: { flexDirection: 'row', backgroundColor: '#E9ECE8', borderRadius: 9, padding: 3 },
  segment: { paddingHorizontal: 9, paddingVertical: 5, borderRadius: 7 },
  segmentActive: { backgroundColor: '#FFFFFF' },
  segmentText: { color: '#819087', fontSize: 11, fontWeight: '700' },
  segmentTextActive: { color: '#356B4A' },
  list: { paddingBottom: 20 },
  spotCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 18, padding: 14, marginBottom: 11, shadowColor: '#173A24', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.05, shadowRadius: 9, elevation: 2 },
  spotIcon: { width: 48, height: 48, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  wifiGlyph: { color: '#376C4B', fontSize: 30, fontWeight: '800', transform: [{ rotate: '-45deg' }] },
  spotBody: { flex: 1, marginLeft: 12 },
  spotTitleRow: { flexDirection: 'row', alignItems: 'center' },
  spotName: { color: '#1B2C21', fontSize: 15, fontWeight: '800', maxWidth: '90%' },
  check: { color: '#39A767', fontWeight: '900', marginLeft: 5, fontSize: 15 },
  venue: { color: '#77837B', fontSize: 12, marginTop: 4 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  distance: { color: '#397950', fontSize: 11, fontWeight: '800' },
  metaDot: { color: '#BBC4BD', marginHorizontal: 6 },
  meta: { color: '#8A958D', fontSize: 11 },
  chevron: { color: '#9EAAA1', fontSize: 27, marginLeft: 7 },
  footerNote: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 8, paddingHorizontal: 6 },
  footerIcon: { fontSize: 13, marginRight: 8 },
  footerText: { flex: 1, color: '#93A098', fontSize: 11, lineHeight: 17 },
  modalBackdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(15, 32, 21, 0.35)' },
  modalCard: { backgroundColor: '#FBFCFA', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 22, paddingBottom: 28 },
  modalHandle: { width: 38, height: 4, borderRadius: 3, backgroundColor: '#D5DCD5', alignSelf: 'center', marginBottom: 23 },
  modalHeadingRow: { flexDirection: 'row', alignItems: 'center' },
  modalIcon: { width: 54, height: 54, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  modalHeadingCopy: { marginLeft: 13, flex: 1 },
  modalTitle: { color: '#17291E', fontSize: 20, fontWeight: '800' },
  modalVenue: { color: '#7F8D83', marginTop: 5, fontSize: 12 },
  detailBox: { backgroundColor: '#F0F5F0', borderRadius: 16, padding: 15, marginTop: 22 },
  detailLabel: { color: '#7D9783', fontSize: 10, fontWeight: '800', letterSpacing: 1, marginTop: 9 },
  detailValue: { color: '#304C38', fontSize: 13, lineHeight: 19, marginTop: 3 },
  consentText: { color: '#7A887E', fontSize: 12, lineHeight: 18, marginTop: 17 },
  primaryButton: { backgroundColor: '#3C7952', borderRadius: 14, alignItems: 'center', paddingVertical: 15, marginTop: 18 },
  primaryButtonDone: { backgroundColor: '#729982' },
  primaryButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  closeButton: { alignItems: 'center', paddingVertical: 13, marginTop: 2 },
  closeButtonText: { color: '#637268', fontSize: 13, fontWeight: '700' },
});
