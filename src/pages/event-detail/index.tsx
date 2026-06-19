import React, { useState, useMemo } from 'react';
import { View, Text, Button, Input, Textarea } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classnames from 'classnames';
import { RiskCard, RiskStatus, EventPackage } from '@/types/risk';
import { mockRiskCards, mockMonitorTargets } from '@/data/mockRisks';
import { mockEventPackages } from '@/data/mockEvents';
import StatusTag, { TagType } from '@/components/StatusTag';
import styles from './index.module.scss';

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

const statusOptions: Array<{ key: RiskStatus; label: string }> = [
  { key: 'unverified', label: '未核实' },
  { key: 'confirmed', label: '已确认' },
  { key: 'exaggerated', label: '恶意夸大' },
  { key: 'handled', label: '已处理' },
];

const EventDetailPage: React.FC = () => {
  const router = useRouter();
  const riskId = router.params.id || 'r001';

  const currentRisk = useMemo(() => {
    return mockRiskCards.find((r) => r.id === riskId) || mockRiskCards[0];
  }, [riskId]);

  const relatedEvent = useMemo(() => {
    if (currentRisk.eventId) {
      return mockEventPackages.find((e) => e.id === currentRisk.eventId);
    }
    return null;
  }, [currentRisk]);

  const relatedRisks = useMemo(() => {
    return mockRiskCards.filter(
      (r) =>
        r.id !== currentRisk.id &&
        (r.riskType === currentRisk.riskType ||
          r.monitorTargetId === currentRisk.monitorTargetId)
    );
  }, [currentRisk]);

  const [selectedRelatedIds, setSelectedRelatedIds] = useState<string[]>([]);
  const [status, setStatus] = useState<RiskStatus>(currentRisk.status);
  const [conclusion, setConclusion] = useState(relatedEvent?.conclusion || '');
  const [customerStatus, setCustomerStatus] = useState(relatedEvent?.customerStatus || '');
  const [responsibleDept, setResponsibleDept] = useState(relatedEvent?.responsibleDept || '');
  const [expectedReplyTime, setExpectedReplyTime] = useState(relatedEvent?.expectedReplyTime || '');

  const toggleRelated = (id: string) => {
    setSelectedRelatedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleMerge = () => {
    if (selectedRelatedIds.length === 0) {
      Taro.showToast({ title: '请先选择要合并的内容', icon: 'none' });
      return;
    }
    Taro.showModal({
      title: '确认合并',
      content: `将把 ${selectedRelatedIds.length} 条相似内容与当前风险合并为一个事件包，是否继续？`,
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({ title: '已合并为事件包', icon: 'success' });
        }
      },
    });
  };

  const handleSave = () => {
    Taro.showToast({ title: '保存成功', icon: 'success' });
    setTimeout(() => {
      Taro.navigateBack();
    }, 1000);
  };

  const handleViewScripts = () => {
    Taro.switchTab({
      url: '/pages/scripts/index',
    });
  };

  return (
    <View className={styles.page}>
      <View className={styles.detailSection}>
        <Text className={styles.sectionTitle}>风险详情</Text>
        <View className={styles.titleRow}>
          <Text className={styles.riskTitle}>{currentRisk.title}</Text>
          <StatusTag type={getStatusTagType(status)} text={statusOptions.find((s) => s.key === status)?.label || ''} />
        </View>

        <View className={styles.tagsRow}>
          <StatusTag type={getRiskTagType(currentRisk.riskType)} text={currentRisk.riskTypeLabel} />
          <StatusTag
            type={getEmotionTagType(currentRisk.emotion)}
            text={`情绪：${currentRisk.emotionLabel}`}
          />
          {relatedEvent && <StatusTag type="default" text="已归并到事件包" />}
        </View>

        <View className={styles.metaGrid}>
          <View className={styles.metaItem}>
            <Text className={styles.metaLabel}>监测对象：</Text>
            <Text className={styles.metaValue}>{currentRisk.monitorTargetName}</Text>
          </View>
          <View className={styles.metaItem}>
            <Text className={styles.metaLabel}>发布时间：</Text>
            <Text className={styles.metaValue}>{currentRisk.publishTime}</Text>
          </View>
          <View className={styles.metaItem}>
            <Text className={styles.metaLabel}>相似内容：</Text>
            <Text className={styles.metaValue}>{currentRisk.relatedCount} 条</Text>
          </View>
        </View>

        <View className={styles.platformRow}>
          {currentRisk.platforms.map((p) => (
            <StatusTag key={p.name} type="platform" text={`${p.name} ${p.count}`} />
          ))}
          <StatusTag type="stage" text={currentRisk.policyStage} />
        </View>

        <View className={styles.originalBox}>
          <Text className={styles.originalLabel}>典型原文</Text>
          <Text className={styles.originalText}>{currentRisk.originalContent}</Text>
        </View>
      </View>

      <View className={styles.detailSection}>
        <Text className={styles.sectionTitle}>案例归并</Text>
        <View className={styles.relatedList}>
          {relatedRisks.length > 0 ? (
            relatedRisks.slice(0, 5).map((r) => (
              <View key={r.id} className={styles.relatedItem} onClick={() => toggleRelated(r.id)}>
                <View
                  className={classnames(
                    styles.relatedCheckbox,
                    selectedRelatedIds.includes(r.id) && styles.checked
                  )}
                >
                  {selectedRelatedIds.includes(r.id) && <View className={styles.checkMark} />}
                </View>
                <View className={styles.relatedContent}>
                  <Text className={styles.relatedTitle}>{r.title}</Text>
                  <Text className={styles.relatedMeta}>
                    {r.riskTypeLabel} · {r.publishTime} · {r.platforms[0]?.name}
                  </Text>
                </View>
              </View>
            ))
          ) : (
            <Text className={styles.originalText}>暂无相关相似内容</Text>
          )}
        </View>
        {relatedRisks.length > 0 && (
          <View className={styles.mergeBtnRow}>
            <Button className={styles.mergeBtn} onClick={handleMerge}>
              合并选中 ({selectedRelatedIds.length})
            </Button>
          </View>
        )}
      </View>

      <View className={styles.detailSection}>
        <Text className={styles.sectionTitle}>内部核查信息</Text>

        <View className={styles.formGroup}>
          <Text className={styles.formLabel}>核实状态</Text>
          <View className={styles.statusOptions}>
            {statusOptions.map((opt) => (
              <View
                key={opt.key}
                className={classnames(styles.statusOption, status === opt.key && styles.active)}
                onClick={() => setStatus(opt.key)}
              >
                <Text>{opt.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.formGroup}>
          <Text className={styles.formLabel}>核查结论</Text>
          <Textarea
            className={styles.formTextarea}
            placeholder="请输入内部核查结论..."
            value={conclusion}
            onInput={(e) => setConclusion(e.detail.value)}
          />
        </View>

        <View className={styles.formGroup}>
          <Text className={styles.formLabel}>客户当前状态</Text>
          <Textarea
            className={styles.formTextarea}
            placeholder="请输入客户沟通进展、当前态度等..."
            value={customerStatus}
            onInput={(e) => setCustomerStatus(e.detail.value)}
          />
        </View>

        <View className={styles.formGroup}>
          <Text className={styles.formLabel}>责任部门</Text>
          <Input
            className={styles.formInput}
            placeholder="如：合规部、理赔部..."
            value={responsibleDept}
            onInput={(e) => setResponsibleDept(e.detail.value)}
          />
        </View>

        <View className={styles.formGroup}>
          <Text className={styles.formLabel}>预计答复时间</Text>
          <Input
            className={styles.formInput}
            placeholder="如：2026-06-21 18:00"
            value={expectedReplyTime}
            onInput={(e) => setExpectedReplyTime(e.detail.value)}
          />
        </View>
      </View>

      <View className={styles.bottomBar}>
        <Button className={classnames(styles.actionBtn, styles.outline)} onClick={handleViewScripts}>
          查看话术
        </Button>
        <Button className={classnames(styles.actionBtn, styles.primary)} onClick={handleSave}>
          保存信息
        </Button>
      </View>
    </View>
  );
};

export default EventDetailPage;
