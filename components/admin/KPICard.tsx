import React from 'react';

import { Colors } from '@/constants/Colors';
import { useAppColorScheme } from '@/hooks/useTheme';
import { formatCurrency } from '@/utils/currency';
import { KpiRow, KpiTile } from '@/components/dashboard';

type KPICardProps = {
  ordersCount: number;
  totalRevenue: number;
  isLoading?: boolean;
};

/**
 * Shared wrapper for displaying total orders and revenue KPIs in the admin panel.
 * Refactored to reuse KpiRow and KpiTile instead of duplicating layout and styles.
 */
export function KPICard({
  ordersCount,
  totalRevenue,
  isLoading,
}: KPICardProps) {
  const colorScheme = useAppColorScheme();
  const colors = Colors[colorScheme];

  return (
    <KpiRow>
      <KpiTile
        icon="receipt-outline"
        iconColor={colors.primary}
        label="Total Orders"
        value={isLoading ? '…' : ordersCount.toLocaleString()}
        isLoading={isLoading}
      />
      <KpiTile
        icon="cash-outline"
        iconColor={colors.accent}
        label="Total Revenue"
        value={isLoading ? '…' : formatCurrency(totalRevenue)}
        isLoading={isLoading}
      />
    </KpiRow>
  );
}
