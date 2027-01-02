---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21bb240e52014dfc728e4dddc5dda89f48e5cb0c9ab0267040019c726be90d4a
title: ライセンス モデルを理解する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/license_product_keys.md
canonical_url: https://help.tableau.com/current/online/ja-jp/license_product_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ab0dfd35d6f3ea3fdf8a17746013a7f0a8392475fa32823b60de17114a13b0d
description: Understand Tableau license models, editions, product keys, and subscriptions.
---
[メイン コンテンツに進む](#main-content)

# ライセンス モデルを理解する

このトピックでは、さまざまなライセンス モデルと、それらに関連する可能性のあるプロダクト キーまたはサブスクリプションについて説明します。プロダクト キーとサブスクリプションが Tableau Cloud でどのように表現されるかを示した、視覚的にわかりやすい内容が「[Tableau カスタマー ポータル](http://customer.tableausoftware.com/)」にあります。

プロダクト キーを Tableau カスタマー ポータル (Tableau Desktop および Tableau Prep Builder) で確認する場合は、製品固有のプレフィックスに注意してください。

<table style="max-width: 100%;" class="simple-table"><colgroup><col> <col></colgroup><tbody><tr><td>プロダクト キー プレフィックス</td><td>説明</td></tr><tr><td>TC</td><td>Tableau Creator のプロダクト キー。<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> および <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span> のアクティブ化または非アクティブ化に使用できます。</td></tr><tr><td>TD</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> のプロダクトキー。<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> のアクティブ化または非アクティブ化にのみ使用できます。これは従来のプロダクト キーであり、もう販売も提供もされていません。</td></tr></tbody></table>

## 期間ライセンス モデル

Tableau の期間ライセンス モデルは、Tableau Cloud の使用を許可する指標で定義されています。期間ライセンスは、サブスクリプション ライセンスとも呼ばれます。Tableau は現在、Tableau Cloud へのアクセスをサブスクリプション ライセンスで販売しています。サブスクリプション ライセンス モデルでは、お客様は 1 年間のサブスクリプション料金を支払います。サブスクリプションの有効期限が切れると、ソフトウェアは動作しなくなります。

Tableau Cloud サブスクリプション ライセンスは、ロールベース、コアベース、または容量ベースです。すべてのロールと機能を備えた 1 つのライセンス キーを購入することもできます。このライセンスは、更新可能なサブスクリプション ライセンス (Updatable Subscription License、USL) と呼ばれます。Tableau Cloud でアクティブ化する必要があるキーは 1 つだけであり、購入の全体を表しています。

- _ユーザーベース ライセンス_では、使用可能な各役割タイプのライセンスに基づいてユーザーを追加できます。
- _使用量ベースのライセンス_では、Tableau Cloud 内の Viewer ユーザーアカウント数には制限がありません。代わりに、ライセンスは使用ごと、より具体的には分析インプレッションごとになります。_埋め込み分析の使用量ベースのライセンス_は、使用量ベースのライセンスの 1 種です。
- _容量ベースのライセンス_では、Tableau Cloud の Viewer ユーザーを無制限に利用でき、これまでのユーザーごと月ごとの Viewer ライセンスに代わるものです。Viewer ごとに料金を支払うのではなく、展開でサポートできる同時使用量を定義する容量単位を購入します。少なくとも 1 つの Creator ライセンスの展開が必要です。Creator と Explorer は、引き続きユーザーごとに月単位でライセンスが付与されます。

### ロールベースのライセンス モデル

Tableau ではロールベース期間ライセンスを提供しており、一連の機能をさまざまな価格で利用できます。ロールベースの期間ライセンスには、Display、Viewer, Explorer、Creator の 4 種類があります。

- _Display ライセンス_を使用すると、広い範囲の内部ユーザーに Tableau コンテンツを共有して表示することができ、対話形式ではない共用の画面を使用したダッシュボードを提供できます。Display ライセンスには、個別のサイト ロールはありません。Display ライセンスを使用する場合、管理者は、ライセンスを取得したディスプレイの場所ごとに専用のログイン アカウントを作成します。これは、個々のユーザーのログイン アカウントとは異なり、最大のサイト ロールである Viewer を割り当てます。
- _Viewer ライセンス_では、Tableau Cloud でワークブックを表示し、操作することができます。Viewer ライセンスではユーザーに対し、Tableau Mobile へのアクセス、ワークブックへのコメント追加、さまざまな形式でのビジュアルのエクスポート、ワークブックのサマリー データのダウンロード、それ自体に関するサブスクリプションの作成、データ ドリブン アラートの受信も許可します。
- _Explorer ライセンスで_は、以前の Tableau Cloud リリースで利用可能なユーザーベースの期間ライセンスと似ており、Viewer ライセンスで提供される権限に加えて、追加の権限が含まれています。Explorer ライセンスでは、Web ブラウザーを使用したワークブック作成権限のほか、コラボレーション機能の完全なセットへのアクセスが許可されます。
- _Creator ライセンス_では、Tableau Cloud を使用する際に幅広い権限が付与され、Tableau Desktop や Tableau Prep Builder も使用できます。Creator ライセンスでは、Explorer ライセンスで使用できるすべての権限に加え、Tableau Cloud を使用する際に、次の権限を使用できます。
    - 新しいデータ ソースから新しいワークブックを作成したりパブリッシュしたりする。
    - \[データ\] ペインの埋め込みデータ ソースを編集する。
    - 新しいデータ接続を作成したりパブリッシュしたりする。
    - Tableau Desktop と Tableau Prep Builder では、ログインベースのライセンス管理 アクティベーションを使用します。

### 使用量ベースのライセンス モデル

使用量ベースのライセンス (UBL) モデルでは、Usage Viewer は分析インプレッションで測定される使用量ごとにライセンスが付与されますが、Creator と Explorer はユーザーごとに定義されます。

分析インプレッションは、Usage Viewer (組織外の閲覧者) が、外部向けアプリケーション内に埋め込まれた (または関連する) 1 つまたは複数の分析、または Pulse メトリクスにアクセスしたときに生成されます。たとえば、Viewer が次のアクションを実行している場合です。

- ダッシュボードを読み込んでいる
- ワークシートを読み込んでいる
- API または UI を介して、画像、PDF、PowerPoint、Tableau ワークブックなどのビジュアライゼーション (ダッシュボードまたはワークシート) をダウンロードまたはエクスポートしている
- サブスクリプションを受け取っている
- Pulse インサイトの詳細を求めるリクエストに成功。詳細リクエストの成功は、Tableau 内の Pulse インターフェイスを操作するユーザーから、または外部アプリケーションが Pulse Insights API にリクエストを行っている埋め込みシナリオから発生する可能性があります。
- VizQL データ サービス要求からの応答を取得します。

**注:** Tableau Pulse はリリース時に使用量ベースのサイトで利用可能になり、2024 年 6 月に分析インプレッションの測定を開始します。

サイト管理者は、分析インプレッションの使用状況に関する[概要メールを毎月](https://help.salesforce.com/s/articleView?id=000390885&type=1)受け取ります。これにより、サイト管理者は使用状況を把握し、予算を管理できます。また、アカウント マネージャーにいつでも使用状況の指標をリクエストして、使用状況を把握することもできます。

### 容量ベースのライセンス モデル

2026 年 7 月以降、容量ベースのライセンス モデルでは、分析アクセスをより広範囲に展開および拡張する必要があるお客様に、容量ベースのユニットを購入するオプションが提供されます。

容量ベースのライセンス モデルでは、Viewer ユーザーはユーザー アカウントごとにライセンスが付与されるわけではありません。代わりに、展開でサポートする必要がある同時使用量を定義する、容量ベースの Viewer ブロックを購入することもできます。このモデルでは、Tableau Cloud に追加できる Viewer ユーザー アカウント数に制限はありません。

Creator と Explorer のライセンスは、引き続きユーザーごと、月ごとに付与されます。容量ベースの Viewer ブロックを購入できるようにするには、展開ごとに Creator ライセンスが少なくとも 1 つ必要です。1 つの導入環境では、容量ベースまたはロールベースの Viewer ライセンスのいずれかを使用できますが、両方を使用することはできません。

容量ベースの各 Viewer ブロックでは、次のタイプのアクションに対する制限が定義されています。これらのタイプは、インフラストラクチャの進化に伴い変更される可能性があります。

**ビジュアライゼーションのアクション:**

- ダッシュボードとビューを開いて更新する操作
- VizQL データ サービス (VDS) の API 呼び出し数
- Pulse メトリクスの探索
- Pulse インサイトの API 呼び出し数

**バックグラウンド アクション:** 

- 抽出の同時更新数
- 抽出 API の呼び出し数
- パブリッシュ API の呼び出し数
- 同時サブスクリプション数
- スケジュールされた Pulse のダイジェスト数

容量ベースのライセンスは、Standard、Enterprise、Cloud+、および Tableau+ Bundle エディションで利用できます。容量はテナントレベルでプロビジョニングされ、Tableau Cloud Manager (TCM) で Tableau Cloud 管理者が個々のサイトに割り当てることができます。特定の容量タイプと制限の詳細については、[Tableau Cloud の容量](https://help.tableau.com/current/online/ja-jp/to_site_capacity.htm)を参照してください。

## 埋め込み分析

Tableau の埋め込み分析サービスは、Tableau Cloud の限定使用ライセンスであり、Tableau Cloud の分析機能を外部向けソリューションに組み込み、組織外のクライアントに Tableau コンテンツとインサイトを提供したいお客様が利用できるようにしたものです。

**注:** 埋め込み分析ライセンスは、フル活用のライセンスと同じ環境では使用できません。埋め込み分析ライセンスに変更するには、まず既存のフル利用ライセンスを非アクティブ化してから、埋め込み分析ライセンスをアクティブ化します。

たとえば、ある組織が、消費者データを分析し、さまざまな消費者の人口統計に関する行動パターンのレポートを生成するサービスを実行しているところを考えてください。このシナリオでは、Tableau Cloud は「人口統計アナライザー」という名前の特定の専用アプリケーションをサポートし、エクスポートされた TXT ファイルや SQL データベースと接続します。組織はセキュア ポータルでクライアントがビジュアライゼーションを利用できるようにし、クライアントはそこにログインしてアカウントを管理し、結果を表示します。エンド ユーザーは、ポータルへのアクセスに使用するアカウントによって一意に識別されます。

ライセンスを確認するには、[カスタマー サクセス](https://www.tableau.com/ja-jp/support/customer-success)にお問い合わせください。

## ライセンス エディション

ライセンス エディションには、ユーザーが利用できる一連の機能が含まれています。ライセンス エディションは展開内で混在させることはできません。つまり、1 つの展開上のすべてのユーザーは同じライセンス エディションを使用する必要があります。ライセンス エディションを選択するときは、展開全体のニーズを考慮してください。

### Tableau Cloud のライセンス種別

- #### Tableau Standard Edition ライセンス
    
    Tableau Standard エディションは、ベースとなる Tableau Cloud のエディションです。ライセンスが付与された各ユーザーに Tableau Cloud へのアクセス権が提供されるほか、ガバナンス、コラボレーション、データ準備、ビジュアル分析の各機能が提供されます。
- #### Tableau Enterprise Edition ライセンス
    
    Enterprise エディションは、Tableau Cloud 上の高度なビジネス環境向けに設計されています。高度な管理、セキュリティ、データ管理機能を必要とする組織に最適であり、より複雑なデータ環境でより多くのユーザーに対応し、エンタープライズ標準を満たすことができます。
    
    Tableau Enterprise に含まれる機能の一覧と詳細については、[Tableau Enterprise について](https://help.tableau.com/current/online/ja-jp/to_tab_enterprise_features.htm)を参照してください。
- #### Tableau Cloud+ Edition ライセンス
    
    Tableau Cloud+ エディションは、Tableau Cloud でのみ使用できます。AI を搭載したセルフサービス分析を、組織の隅々まで浸透させることを目的として設計されています。大規模または複雑な環境向けに設計された高度な機能を備えており、Tableau Agent を活用した高度な AI 機能、50 サイトの上限、リリース プレビュー、Tableau Cloud の Premier Success などを利用できます。
    
    Tableau Cloud+ エディションに含まれる機能の一覧と詳細については、[Tableau Cloud+ Edition について](https://help.tableau.com/current/online/ja-jp/to_tab_cloud_plus_features.htm)を参照してください。
- #### Tableau+ Bundle ライセンス
    
    Tableau+ Bundle は Tableau Cloud で利用できます。これには、Tableau Next を使用したエージェント分析と、Tableau Cloud+ エディション ライセンスが含まれます。
    
    Tableau+ Bundle に含まれる機能の一覧と詳細については、[Tableau+ Bundle について](https://help.tableau.com/current/online/ja-jp/to_tab_plus_features.htm)を参照してください。

### Tableau Server のライセンス種別

- #### Tableau Standard Edition ライセンス
    
    Tableau Standard エディションは、ベースとなる Tableau Server のエディションです。ライセンスが付与された各ユーザーに Tableau Server へのアクセス権が提供されるほか、ガバナンス、コラボレーション、データ準備、ビジュアル分析の各機能が提供されます。
- #### Tableau Enterprise Edition ライセンス
    
    Enterprise エディションは、Tableau Server 上の高度なビジネス環境向けに設計されています。高度な管理、セキュリティ、データ管理機能を必要とする組織に最適であり、より複雑なデータ環境でより多くのユーザーに対応し、エンタープライズ標準を満たすことができます。
    
    Tableau Enterprise に含まれる機能の一覧と詳細については、[Tableau Enterprise について](https://help.tableau.com/current/online/ja-jp/to_tab_enterprise_features.htm)を参照してください。
- #### Tableau Server+ Edition ライセンス
    
    Server+ エディションは、さらに拡張できる柔軟性とインテリジェンスを備え、Tableau Server の機能を最大限に活用したいと考えている組織向けに設計されています。拡張された展開環境 (1 つの本番環境とテスト用の非本番環境を最大 6 つ追加)、事前に構築されたコンテナによるセットアップの高速化、 プレミアム サクセス サポートを必要とする企業に最適で、組織全体での導入を促進し、価値を最大化します。
    
    Tableau Server+ エディションに含まれる機能の一覧と詳細については、Tableau Server ヘルプの[「Tableau Server+ エディションについて」](https://help.tableau.com/current/online/en-us/tab_server_plus_features.htm "Tableau Server+ の機能について説明しているトピックへのリンク")を参照してください。

## Private Connect のライセンス

Tableau Enterprise または Tableau Cloud+ エディション、あるいは Tableau+ バンドルの Tableau Cloud をご利用の場合は、アドオン ライセンスとしてプライベート接続が利用可能です。プライベート接続ごとにアドオン ライセンスが必要です。

プライベート接続を介してデータを送受信するには、データ使用量ブロックも購入する必要があります。プライベート接続のデータ使用量はテラバイト単位で課金されます。

毎月の使用量のサマリは、「[アカウントの概要 (月次) FAQ](https://help.salesforce.com/s/articleView?id=000390885&type=1)」の説明の通りに送信されます。より頻繁に詳細な統計を必要とする Cloud 管理者は、[アクティビティ ログ](https://help.tableau.com/current/online/ja-jp/activity_log_overview.htm)を使用して使用量を確認できます。Tableau Cloud Manager のプライベート接続のリストに表示されるプライベート接続のエンドポイント ID は、アクティビティ ログ イベントの `endpointID` と一致しています。

## 機能ライセンス

**重要:** 2024 年 9 月 16 日以降、Advanced Management と Data Management は、独立したアドオン オプションとしては利用できなくなりました。Advanced Management と Data Management 機能をご利用いただけるのは、以前にこれらをご購入いただいた場合、または、次の特定のエディションのライセンスをご購入いただいている場合に限られます (Tableau Cloud で利用可能な Tableau Enterprise、Tableau Cloud+、Tableau+ Bundle、あるいは、Tableau Server で利用可能な Tableau Enterprise、Tableau Server+)。

機能ライセンスは、他のライセンスとは異なる方法で販売されます。独立ライセンスを含む機能は、展開内のすべてのユーザー でライセンスを取得する必要があります。

これらの機能は毎年ライセンスを取得するものであり、ライセンスという意味では、これらの機能をユーザーベースで使用できるかどうかについては「すべてか無しか」となります。

- データ管理
- Advanced Management
- ログインベースのライセンス管理

**注:** 更新可能なサブスクリプション ライセンスには、機能とロールの両方が 1 つのライセンスに含まれています。別の機能やそれに関連するロールのために、複数のライセンスやプロダクト キーをアクティブ化する必要はなくなりました。

### データ管理

データ管理 ライセンスには、Tableau Catalog と Tableau Prep Conductor が含まれています。詳細については、[データ管理 について](https://help.tableau.com/current/online/ja-jp/dm_overview.htm)を参照してください。

### Advanced Management

Tableau Cloud Advanced Management は、展開ごとにライセンスが付与されます。Advanced Management と含まれている機能の詳細については、[Tableau Cloud 上の Tableau Advanced Management について](https://help.tableau.com/current/online/ja-jp/itm_intro.htm)を参照してください。

### ログインベースのライセンス管理

ログインベースのライセンス管理 (LBLM) により、Tableau Desktop と Tableau Prep Builder のライセンス発行が簡素化されます。エンド ユーザーはプロダクト キーをアクティブ化する必要がなく、Cloud Creators が Cloud サイト (LBLM) にサインインすることにより、Tableau Desktop と Tableau Prep Builder をアクティブ化して使用できます。

詳細については、[ログインベースのライセンス管理を使用して Tableau をライセンス認証する](https://help.tableau.com/current/online/ja-jp/license_lblm.htm)を参照してください。