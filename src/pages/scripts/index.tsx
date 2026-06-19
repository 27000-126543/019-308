import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, Input } from '@tarojs/components';
import classnames from 'classnames';
import { RiskStatus, ScriptRole, RiskType } from '@/types/risk';
import { mockScripts } from '@/data/mockScripts';
import ScriptCard from '@/components/ScriptCard';
import styles from './index.module.scss';

type StatusFilter = RiskStatus | 'all';
type RoleFilter = ScriptRole | 'all';
type TypeFilter = RiskType | 'all';

const statusOptions: Array<{ key: StatusFilter; label: string }> = [
  { key: 'all', label: '全部状态' },
  { key: 'unverified', label: '未核实' },
  { key: 'confirmed', label: '已确认' },
  { key: 'exaggerated', label: '恶意夸大' },
];

const roleOptions: Array<{ key: RoleFilter; label: string }> = [
  { key: 'all', label: '全部角色' },
  { key: 'service', label: '客服' },
  { key: 'agent', label: '代理人' },
  { key: 'official', label: '官微' },
];

const typeOptions: Array<{ key: TypeFilter; label: string }> = [
  { key: 'all', label: '全部类型' },
  { key: 'mislead', label: '销售误导' },
  { key: 'claim', label: '拒赔争议' },
  { key: 'refund', label: '退保纠纷' },
];

const ScriptsPage: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [keyword, setKeyword] = useState('');

  const filteredScripts = useMemo(() => {
    let result = [...mockScripts];
    if (statusFilter !== 'all') {
      result = result.filter((s) => s.status === statusFilter);
    }
    if (roleFilter !== 'all') {
      result = result.filter((s) => s.role === roleFilter);
    }
    if (typeFilter !== 'all') {
      result = result.filter((s) => s.riskType === typeFilter || s.riskType === 'all');
    }
    if (keyword.trim()) {
      const kw = keyword.trim().toLowerCase();
      result = result.filter(
        (s) =>
          s.title.toLowerCase().includes(kw) ||
          s.fullScript.toLowerCase().includes(kw) ||
          s.keyPoints.some((p) => p.toLowerCase().includes(kw))
      );
    }
    return result;
  }, [statusFilter, roleFilter, typeFilter, keyword]);

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.pageTitle}>话术中心</Text>
        <Text className={styles.pageSubtitle}>标准化回应，避免各说各话</Text>
      </View>

      <ScrollView scrollY className={styles.content}>
        <View className={styles.filterSection}>
          <View className={styles.searchBar}>
            <Text className={styles.searchIcon}>🔍</Text>
            <Input
              className={styles.searchInput}
              placeholder="搜索话术关键词"
              value={keyword}
              onInput={(e) => setKeyword(e.detail.value)}
            />
          </View>

          <View className={styles.filterGroup}>
            <Text className={styles.filterLabel}>核实状态</Text>
            <View className={styles.filterOptions}>
              {statusOptions.map((opt) => (
                <View
                  key={opt.key}
                  className={classnames(styles.filterOption, statusFilter === opt.key && styles.active)}
                  onClick={() => setStatusFilter(opt.key)}
                >
                  <Text>{opt.label}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className={styles.filterGroup}>
            <Text className={styles.filterLabel}>适用角色</Text>
            <View className={styles.filterOptions}>
              {roleOptions.map((opt) => (
                <View
                  key={opt.key}
                  className={classnames(styles.filterOption, roleFilter === opt.key && styles.active)}
                  onClick={() => setRoleFilter(opt.key)}
                >
                  <Text>{opt.label}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className={styles.filterGroup}>
            <Text className={styles.filterLabel}>风险类型</Text>
            <View className={styles.filterOptions}>
              {typeOptions.map((opt) => (
                <View
                  key={opt.key}
                  className={classnames(styles.filterOption, typeFilter === opt.key && styles.active)}
                  onClick={() => setTypeFilter(opt.key)}
                >
                  <Text>{opt.label}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {filteredScripts.length > 0 ? (
          filteredScripts.map((script) => <ScriptCard key={script.id} data={script} />)
        ) : (
          <View className={styles.emptyState}>
            <Text className={styles.emptyText}>暂无匹配的话术模板</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default ScriptsPage;
