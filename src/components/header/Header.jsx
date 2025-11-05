import React from 'react';
import { GlassCard } from '../layout/Glasscard';
import { DateUtils } from '../../utils/DateUtils';

export const Header = () => (
  <GlassCard className="p-6 md:p-7 lg:p-8 col-span-12 md:col-span-4 lg:col-span-3 xl:col-span-3 w-full md:w-auto">
    <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-200 to-slate-400 bg-clip-text text-transparent">TaskFlow</h1>
    <p className="text-slate-400 mt-2">{DateUtils.formatFullDate(new Date())}</p>
  </GlassCard>
);