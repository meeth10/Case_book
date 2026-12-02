---
title: Financial PDF agent
summary: A local-only agent that pulls financial statements out of annual-report PDFs and answers questions from the extracted numbers.
date: 2026-11-30
dateLabel: In progress
kind: project
link: https://github.com/meeth10/financial-pdf-agent
linkLabel: View the code
tags: [Python, Financial statements, Local AI]
---

## How it works

The pipeline finds the statement pages, falls back to OCR for scans, rebuilds the tables and normalizes units and fiscal periods. It then checks that the numbers reconcile against accounting rules before anything is stored.

A local language model only resolves ambiguity and answers questions from the stored figures. It never does the arithmetic or invents a number.

## Status

Extraction and validation work. Accuracy across a wide set of real annual reports is the open work.
