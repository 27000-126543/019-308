import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';

export type TagType =
  | 'risk-mislead'
  | 'risk-claim'
  | 'risk-refund'
  | 'emotion-negative'
  | 'emotion-neutral'
  | 'emotion-positive'
  | 'status-unverified'
  | 'status-confirmed'
  | 'status-exaggerated'
  | 'status-handled'
  | 'platform'
  | 'stage'
  | 'default';

interface StatusTagProps {
  type?: TagType;
  text: string;
  className?: string;
}

const StatusTag: React.FC<StatusTagProps> = ({ type = 'default', text, className }) => {
  const tagClass = classnames(
    styles.tag,
    {
      [styles.riskMislead]: type === 'risk-mislead',
      [styles.riskClaim]: type === 'risk-claim',
      [styles.riskRefund]: type === 'risk-refund',
      [styles.emotionNegative]: type === 'emotion-negative',
      [styles.emotionNeutral]: type === 'emotion-neutral',
      [styles.emotionPositive]: type === 'emotion-positive',
      [styles.statusUnverified]: type === 'status-unverified',
      [styles.statusConfirmed]: type === 'status-confirmed',
      [styles.statusExaggerated]: type === 'status-exaggerated',
      [styles.statusHandled]: type === 'status-handled',
      [styles.platform]: type === 'platform',
      [styles.stage]: type === 'stage',
      [styles.default]: type === 'default',
    },
    className
  );

  return (
    <View className={tagClass}>
      <Text>{text}</Text>
    </View>
  );
};

export default StatusTag;
