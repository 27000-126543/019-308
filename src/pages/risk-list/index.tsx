import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro, { usePullDownRefresh } from '@tarojs/taro';
import classnames from 'classnames';
import { MonitorType, RiskType } from '@/types/risk';
import { mockRiskCards, mockMonitorTargets } from '@/data/mockRisks';
import MonitorSelector from '@/components/MonitorSelector';
import RiskCard from '@/components/RiskCard';
import styles from './index.module.scss';

type RiskFilterType = RiskType | 'all';

const riskFilterTabs: Array<{ key: RiskFilterType; label: string }> = [
  { key: 'all', label: '全部' },
  { key: 'mislead', label: '销售误导' },
  { key: 'claim', label: '拒赔争议' },
  { key: 'refund', label: '退保纠纷' },
];

const RiskListPage: React.FC = () => {
  const [selectedType, setSelectedType] = useState<MonitorType | 'all'>('all');
  const [selectedTargetId, setSelectedTargetId] = useState<string | 'all'>('all');
  const [riskFilter, setRiskFilter] = useState<RiskFilterType>('all');

  usePullDownRefresh(() => {
    setTimeout(() => {
      Taro.stopPullDownRefresh();
      Taro.showToast({ title: '刷新成功', icon: 'success' });
    }, 800);
  });

  const stats = useMemo(() => {
    const total = mockRiskCards.length;
    const unverified = mockRiskCards.filter((r) => r.status === 'unverified').length;
    const highRisk = mockRiskCards.filter(
      (r) => r.riskType === 'mislead' || r.riskType === 'claim'
    ).length;
    return { total, unverified, highRisk };
  }, []);

  const filteredRisks = useMemo(() => {
    let result = [...mockRiskCards];
    if (selectedTargetId !== 'all') {
      result = result.filter((r) => r.monitorTargetId === selectedTargetId);
    }
    if (riskFilter !== 'all') {
      result = result.filter((r) => r.riskType === riskFilter);
    }
    return result;
  }, [selectedTargetId, riskFilter]);

  const filterCounts = useMemo(() => {
    let base = [...mockRiskCards];
    if (selectedTargetId !== 'all') {
      base = base.filter((r) => r.monitorTargetId === selectedTargetId);
    }
    return {
      all: base.length,
      mislead: base.filter((r) => r.riskType === 'mislead').length,
      claim: base.filter((r) => r.riskType === 'claim').length,
      refund: base.filter((r) => r.riskType === 'refund').length,
    };
  }, [selectedTargetId]);

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.pageTitle}>今日风险监测</Text>
        <Text className={styles.pageSubtitle}>实时掌握声誉风险动态</Text>
        <View className={styles.statsRow}>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>{stats.total}</Text>
            <Text className={styles.statLabel}>风险总数</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>{stats.unverified}</Text>
            <Text className={styles.statLabel}>待核实</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>{stats.highRisk}</Text>
            <Text className={styles.statLabel}>高风险</Text>
          </View>
        </View>
      </View>

      <ScrollView scrollY className={styles.content}>
        <MonitorSelector
          targets={mockMonitorTargets}
          selectedType={selectedType}
          selectedTargetId={selectedTargetId}
          onTypeChange={setSelectedType}
          onTargetChange={setSelectedTargetId}
        />

        <View className={styles.filterBar}>
          {riskFilterTabs.map((tab) => (
            <View
              key={tab.key}
              className={classnames(styles.filterTab, riskFilter === tab.key && styles.active)}
              onClick={() => setRiskFilter(tab.key)}
            >
              <Text>{tab.label}</Text>
              <Text className={styles.filterTabCount}>
                {filterCounts[tab.key as keyof typeof filterCounts]}
              </Text>
            </View>
          ))}
        </View>

        {filteredRisks.length > 0 ? (
          filteredRisks.map((risk) => <RiskCard key={risk.id} data={risk} />)
        ) : (
          <View className={styles.emptyState}>
            <Text className={styles.emptyText}>暂无相关风险数据</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default RiskListPage;
