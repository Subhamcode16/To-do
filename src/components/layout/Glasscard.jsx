import React from 'react';
import { motion } from 'framer-motion';
import { AnimationVariants } from '../../utils/AnimationVariants';

export const GlassCard = ({ children, className = "" }) => (
  <motion.div variants={AnimationVariants.card} className={'bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-black/50 ' + className}>
    {children}
  </motion.div>
);