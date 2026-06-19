import React, { useMemo } from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import { MonitorType, MonitorTarget } from '@/types/risk';
import styles from './index.module.scss';

interface MonitorSelectorProps {
  targets: MonitorTarget[];
  selectedType: MonitorType | 'all';
  selectedTargetId: string | 'all';
  onTypeChange: (type: MonitorType | 'all') => void;
  onTargetChange: (targetId: string | 'all') => void;
}

const typeTabs: Array<{ key: MonitorType | 'all'; label: string }> = [
  { key: 'all', label: '全部' },
  { key: 'product', label: '产品' },
  { key: 'branch', label: '分公司' },
  { key: 'agent', label: '代理人' },
];

const MonitorSelector: React.FC<MonitorSelectorProps> = ({
  targets,
  selectedType,
  selectedTargetId,
  onTypeChange,
  onTargetChange,
}) => {
  const filteredTargets = useMemo(() => {
    if (selectedType === 'all') return targets;
    return targets.filter((t) => t.type === selectedType);
  }, [targets, selectedType]);

  return (
    <View className={styles.wrapper}>
      <View className={styles.typeTabs}>
        {typeTabs.map((tab) => (
          <View
            key={tab.key}
            className={classnames(styles.typeTab, selectedType === tab.key && styles.active)}
            onClick={() => {
              onTypeChange(tab.key);
              onTargetChange('all');
            }}
          >
            <Text>{tab.label}</Text>
          </View>
        ))}
      </View>
      <View className={styles.targetList}>
        <View
          className={classnames(
            styles.targetItem,
            selectedTargetId === 'all' && styles.active,
            selectedTargetId === 'all' && styles.allTag
          )}
          onClick={() => onTargetChange('all')}
        >
          <Text>全部对象</Text>
        </View>
        {filteredTargets.map((target) => (
          <View
            key={target.id}
            className={classnames(styles.targetItem, selectedTargetId === target.id && styles.active)}
            onClick={() => onTargetChange(target.id)}
          >
            <Text>{target.name}</Text>
            {target.extra && <Text className={styles.targetExtra}>{target.extra}</Text>}
          </View>
        ))}
      </View>
    </View>
  );
};

export default MonitorSelector;
