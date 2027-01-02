---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8977a0b2135a9a5e929cc263e51ace8f2e02e123e08880ea50bdb613ba02cebc
title: 予測モデルの選択
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/predictions_choosing_model.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/predictions_choosing_model.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24e2f67a8e23207c667b7c188924bcac979404afc38a652878b1b404b71fa2dd
description: Choose a predictive model among linear, regularized, and Gaussian process regression.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 予測モデルの選択

予測モデリング関数は、線形回帰、正規化線形回帰、およびガウス プロセス回帰をサポートします。これらのモデルは、さまざまなユース ケースと予測タイプをサポートするほか、制限も異なります。

## サポートされているモデル

### 線形回帰

[線形回帰](https://en.wikipedia.org/wiki/Linear_regression) (通常の最小二乗回帰または OLS とも呼ばれる) は、予測と予測ターゲットの間に線形関係を持つ予測変数が 1 つまたは複数あり、これらの予測変数が基礎となる同じ条件の影響を受けず、同じデータの 2 つのインスタンス (たとえば、ドルとユーロで表される売上高) を表さない場合に使用するのが最適です。線形回帰は、Tableau の予測モデリング関数の既定のモデルです。モデルを指定しない場合は、線形回帰が使用されます。このモデルは、表計算の最初の引数として **"model=linear"** を含めることによって明示的に指定できます。

#### 例:

`MODEL_QUANTILE(   "model=linear",   0.5,   SUM([Sales]),   ATTR(DATETRUNC('month',([Order Date]))   )`

### 正規化線形回帰

[正規化線形回帰](https://en.wikipedia.org/wiki/Regularized_least_squares)は、2 つ以上の独立変数の間に近似線形関係がある場合に使用するのが最適であり、[多重共線性](https://en.wikipedia.org/wiki/Multicollinearity)とも呼ばれます。これは、実際のデータ セットで頻繁に見られます。既定の線形回帰の代わりに、このモデルを使用するには、表計算の最初の引数として **"model=rl"** を含めます。

#### 例:

`MODEL_QUANTILE(   "model=rl",   0.5,   SUM([Sales]),   ATTR(DATETRUNC('month',([Order Date]))   )`

### ガウス プロセス回帰

[ガウス プロセス回帰](https://en.wikipedia.org/wiki/Gaussian_process)は、時間や空間などの連続ドメインで予測を生成する場合や、変数と予測ターゲットの間に非線形関係がある場合に使用するのが最適です。Tableau のガウス プロセス回帰は、予測変数として 1 つの**順序付き**ディメンションを持つ必要がありますが、予測変数として複数の**非順序付き**ディメンションを含めることができます。メジャーは、Tableau のガウス プロセス回帰では予測変数として使用できないことに注意してください。既定の線形回帰の代わりに、このモデルを使用するには、表計算の最初の引数として **"model=gp"** を含めます。

**注:** _順序付き_ディメンションとは、値をシーケンスできるディメンション (MONTH など) です。_非順序付き_ディメンションとは、値に性別や色などの固有のシーケンスがないディメンションです。

#### 例:

`MODEL_PERCENTILE(   "model=gp",   AVG([Days to Ship Actual]),   ATTR(DATETRUNC('month',([Order Date])))   )`

  

単純なヒューリスティックとして、以下の基準を使用してモデルを選択できます。

- **線形回帰 (既定):** 予測変数が 1 つしかなく、その予測変数がターゲット メトリクスに対して線形関係を持つ場合に使用します。
- **正規化線形回帰:** 複数の予測変数がある場合、特にそれらの予測変数がターゲット メトリクスに対して線形関係を持ち、それらの予測変数が基礎となる類似の関係や傾向の影響を受ける可能性がある場合に使用します。
- **ガウス プロセス回帰:** 時間予測変数または空間予測変数がある場合、またはターゲット メトリクスに対して線形関係を持たない可能性がある予測変数を使用する場合に使用します。