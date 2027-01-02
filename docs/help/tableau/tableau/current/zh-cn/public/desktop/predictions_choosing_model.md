---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af9b6cedd08c59ff272441c4876e0a11287fd706ee715128403bdef0ed06d0eb
title: 选择预测模型
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/predictions_choosing_model.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/predictions_choosing_model.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c86bff492bcdc999c27b0ebd9f8cc0c9c51518516fa8a077d6a10965d5706088
description: Choose a predictive model among linear, regularized, and Gaussian process regression.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 选择预测模型

预测建模函数支持线性回归、正则化线性回归和高斯过程回归。这些模型支持不同的用例和预测类型，并且具有不同的限制。

## 支持的模型

### 线性回归

[线性回归](https://en.wikipedia.org/wiki/Linear_regression)（也称为普通最小二乘回归或 OLS）最适合用于预测和预测目标之间有线性关系的一个或多个预测因子，它们不受相同基础条件的影响，并且它们不表示同一数据的两个实例（例如，以美元和欧元表示的销售额）。线性回归是 Tableau 中预测建模函数的默认模型；如果不指定模型，则使用线性回归。通过包括“**model=linear**”作为表计算中的第一个参数来显式指定此模型。

#### 示例：

`MODEL_QUANTILE(   "model=linear",   0.5,   SUM([Sales]),   ATTR(DATETRUNC('month',([Order Date]))   )`

### 正则化线性回归

当两个或多个独立变量之间有近似线性关系时，最好使用使用[正则化线性回归](https://en.wikipedia.org/wiki/Regularized_least_squares) — 也称为[多线性](https://en.wikipedia.org/wiki/Multicollinearity)。在真实数据集中会经常观察到这种情况。若要使用此模型而不是默认线性回归，请包括“**model=rl**”作为表计算中的第一个参数。

#### 示例：

`MODEL_QUANTILE(   "model=rl",   0.5,   SUM([Sales]),   ATTR(DATETRUNC('month',([Order Date]))   )`

### 高斯过程回归

[高斯过程回归](https://en.wikipedia.org/wiki/Gaussian_process)最适合用于跨连续域（例如时间或空间）生成预测，或者变量与预测目标之间有非线性关系的情况。Tableau 中的高斯过程回归必须具有单个**有序**维度作为预测因子，但可能包含 **多个无序**维度作为预测因子。 请注意，在 Tableau 的高斯过程回归中，无法使用度量作为预测因子。若要使用此模型而不是默认线性回归，请包括“**model=gp**”作为表计算中的第一个参数。

**注意**：_有序_维度是任何其值可以排序的维度，例如月份。_无序_维度是任何其值没有固有序列的维度（例如性别或颜色）。

#### 示例：

`MODEL_PERCENTILE(   "model=gp",   AVG([Days to Ship Actual]),   ATTR(DATETRUNC('month',([Order Date])))   )`

  

作为一种简单的启发式方法，您可以使用以下条件来选择模型：

- **线性回归（默认值**）：如果您只有一个预测因子，并且该预测因子与目标指标具有线性关系，则使用此项。
- **正则化线性回归**：如果您有多个预测因子，特别是当这些预测因子与目标指标有线性关系且预测因子可能受相似基础关系或趋势影响时，则使用此项。
- **高斯过程回归**：如果您有时间或空间预测因子，或者当您使用的预测变量可能与目标指标没有线性关系，则使用此项。