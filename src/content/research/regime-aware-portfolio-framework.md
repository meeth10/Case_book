---
title: Regime-aware portfolio framework
summary: A Python framework that detects market regimes and sizes a portfolio to them.
date: 2026-11-30
dateLabel: In progress
kind: project
tags: [Portfolio construction, Risk, Python]
---

## What it does

A hidden Markov model detects the market regime. GARCH models forecast volatility and an exponentially weighted estimate tracks correlation. The portfolio is then optimized on CVaR and Sharpe ratio.

## Where it is going

A planned LSTM layer would predict regime changes instead of only detecting them after the fact. Separately, a pairs-trading framework built on Entropy-Weighted TOPSIS replaced an earlier neural-network scoring approach.
