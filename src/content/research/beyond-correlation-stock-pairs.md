---
title: "Beyond Correlation: Identifying Optimal Stock Pairs with AI-Driven Analysis and Modern Portfolio Theory"
summary: A pair-selection framework that looks past correlation, combining several dependence measures with portfolio theory.
date: 2026-11-30
dateLabel: SSRN
kind: paper
tags: [Pairs trading, Dependence measures, Portfolio theory]
---

## The idea

Correlation alone is a thin basis for choosing stock pairs. The framework scores candidate pairs on several measures of how two stocks depend on each other: mutual information, tail dependence from a t-copula, transfer entropy and Spearman rank correlation, together with volatility and Sharpe ratio.

## Method

The measures feed a neural network that ranks pairs. Monte Carlo runs test how stable the ranking is, and a fundamental filter screens out pairs that look good statistically but make little business sense.
