import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { RiskCard as RiskCardType } from '@/types/risk';
import StatusTag, { TagType } from '@/components/StatusTag';
import styles from './index.module.scss';

interface RiskCardProps {
  data: RiskCardType;
  onClick?: () => void;
}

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

const getEmotionTagType = (emotion: string): TagType => {
  switch (emotion) {
    case 'negative':
      return 'emotion-negative';
    case 'neutral':
      return 'emotion-neutral';
    case 'positive':
      return 'emotion-positive';
    default:
      return 'default';
  }
};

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

const RiskCardComponent: React.FC<RiskCardProps> = ({ data, onClick }) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      Taro.navigateTo({
        url: `/pages/event-detail/index?id=${data.id}`,
      });
    }
  };

  return (
    <View className={styles.card} onClick={handleClick}>
      <View className={styles.header}>
        <Text className={styles.title}>{data.title}</Text>
        <StatusTag type={getStatusTagType(data.status)} text={data.statusLabel} />
      </View>

      <View className={styles.tagsRow}>
        <StatusTag type={getRiskTagType(data.riskType)} text={data.riskTypeLabel} />
        <StatusTag type={getEmotionTagType(data.emotion)} text={`情绪：${data.emotionLabel}`} />
        {data.isMerged && <Text className={styles.mergedBadge}>已归并</Text>}
      </View>

      <View className={styles.infoRow}>
        <View className={styles.infoItem}>
          <Text className={styles.infoLabel}>监测对象：</Text>
          <Text>{data.monitorTargetName}</Text>
        </View>
      </View>

      <View className={styles.platformsRow}>
        {data.platforms.map((p) => (
          <StatusTag key={p.name} type="platform" text={`${p.name} ${p.count}`} />
        ))}
        <StatusTag type="stage" text={data.policyStage} />
      </View>

      <View className={styles.originalBox}>
        <Text className={styles.originalLabel}>典型原文</Text>
        <Text className={styles.originalText}>{data.originalContent}</Text>
      </View>

      <View className={styles.footer}>
        <Text className={styles.time}>{data.publishTime}</Text>
        <Text className={styles.relatedCount}>相似内容 {data.relatedCount} 条</Text>
      </View>
    </View>
  );
};

export default RiskCardComponent;
