import React from 'react';
import { View, Text, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { ScriptItem } from '@/types/risk';
import StatusTag, { TagType } from '@/components/StatusTag';
import styles from './index.module.scss';

interface ScriptCardProps {
  data: ScriptItem;
}

const getStatusTagType = (status: string): TagType => {
  switch (status) {
    case 'unverified':
      return 'status-unverified';
    case 'confirmed':
      return 'status-confirmed';
    case 'exaggerated':
      return 'status-exaggerated';
    case 'handled':
      return 'status-handled';
    default:
      return 'default';
  }
};

const getRiskTagType = (riskType: string): TagType => {
  switch (riskType) {
    case 'mislead':
      return 'risk-mislead';
    case 'claim':
      return 'risk-claim';
    case 'refund':
      return 'risk-refund';
    default:
      return 'default';
  }
};

const roleLabelMap: Record<string, string> = {
  service: '客服',
  agent: '代理人',
  official: '官微',
};

const ScriptCard: React.FC<ScriptCardProps> = ({ data }) => {
  const handleCopyScript = () => {
    Taro.setClipboardData({
      data: data.fullScript,
      success: () => {
        Taro.showToast({
          title: '话术已复制',
          icon: 'success',
        });
      },
    });
  };

  const handleCopyKeyPoints = () => {
    const text = data.keyPoints.map((p, i) => `${i + 1}. ${p}`).join('\n');
    Taro.setClipboardData({
      data: text,
      success: () => {
        Taro.showToast({
          title: '要点已复制',
          icon: 'success',
        });
      },
    });
  };

  return (
    <View className={styles.card}>
      <View className={styles.header}>
        <Text className={styles.title}>{data.title}</Text>
        <StatusTag type={getStatusTagType(data.status)} text={data.statusLabel} />
      </View>

      <View className={styles.tagsRow}>
        <StatusTag type="default" text={`适用角色：${data.roleLabel}`} />
        {data.riskType !== 'all' && (
          <StatusTag type={getRiskTagType(data.riskType)} text={data.riskTypeLabel} />
        )}
        {data.riskType === 'all' && <StatusTag type="default" text="通用场景" />}
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>回应要点</Text>
        <View className={styles.keyPointsList}>
          {data.keyPoints.map((point, index) => (
            <Text key={index} className={styles.keyPointItem}>
              {point}
            </Text>
          ))}
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>完整话术</Text>
        <View className={styles.scriptBox}>
          <Text className={styles.scriptText}>{data.fullScript}</Text>
        </View>
      </View>

      {data.notes && (
        <View className={styles.section}>
          <View className={styles.notesBox}>
            <Text className={styles.notesLabel}>注意事项</Text>
            <Text className={styles.notesText}>{data.notes}</Text>
          </View>
        </View>
      )}

      <View className={styles.actions}>
        <Button className={classnames(styles.actionBtn, styles.outline)} onClick={handleCopyKeyPoints}>
          复制要点
        </Button>
        <Button className={classnames(styles.actionBtn, styles.primary)} onClick={handleCopyScript}>
          复制完整话术
        </Button>
      </View>
    </View>
  );
};

export default ScriptCard;
