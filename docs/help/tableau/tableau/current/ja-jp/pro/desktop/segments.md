---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b4a91603a5e4e8db4722510d9f8cd57713aaf0b89e71294cb7236f6ee828d79
title: Data 360 へのビジュアル顧客区分の作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/segments.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/segments.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1dc3d11cd51e6fef24b8838bdc51903485ab553cc77dd7ec38f10f5ac1c003f8
description: Create visual segments in Tableau and send them to Salesforce Data 360.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Data 360 へのビジュアル顧客区分の作成

セグメンテーションにより、データ アナリストは Tableau での分析からデータの関連部分を収集し、それらを [Salesforce Data 360](https://www.salesforce.com/products/data/) にシームレスに転送できるようになります。Data 360 では、マーケティング専門家がさまざまなプラットフォーム ([Data 360 for Marketing](https://www.salesforce.com/products/data-cloud-marketing/) など) を使用して、影響の大きい対策を迅速かつ簡単に講じ、マーケティング キャンペーンを強化できます。

## セグメンテーションについて

### 概要と例

Tableau で開始するセグメンテーションでは、アナリストがオーディエンス (通常は顧客) を視覚的に探索し、対象集団の関連部分に関するデータを Data 360 に送信できます。マーケティング担当者は、Data 360 から他の Salesforce クラウドまたはプラットフォームにデータをパブリッシュして、分析やアクションをさらに行うことができます。

セグメンテーションのメリットとその仕組みをより深く理解するために、可能な使用事例について考えてみましょう。Tableau で最近のマーケティング キャンペーンに関するデータの分析をレビューするデータ アナリストは、キャンペーン オーディエンス全体よりもエンゲージメントが低いセグメントを特定します。データ アナリストは、これがデータ全体の重要なサブセットであることを認識しており、マーケティング チームはそれに対処する必要があります。そこで、データ アナリストは、このエンゲージメントの低いセグメントを Data 360 に送信します。

マーケティング チームのメンバー (またはマーケティング担当者) は、Data 360 から顧客区分にアクセスして、エンゲージメントの低いグループに関連するキャンペーン データのフィルター済みビューを取得できます。データ全体のフォーカスされたスニペットにより、マーケティング担当者は、エンゲージメントの向上のために必要なアクションを簡単に判断できます。

マーケティング担当者は、アクション プランを念頭に置いて、Salesforce Marketing Cloud または元のキャンペーンを作成した同様のプラットフォームでセグメントをパブリッシュします。

この例および同様のシナリオで、データ アナリストは Tableau の堅牢な分析機能の恩恵を受けると同時に、結果をマーケティング担当者に効率的に引き渡すことができます。マーケティング担当者には、関連するデータの対象を絞ったビューにアクセスできるというメリットがあり、そのビューを管理したり、すでに使用しているマーケティング ツールに送信したりすることが可能です。最も重要なことは、顧客に効率的にリーチするマーケティング キャンペーンから顧客も利益を得られることです。

### ワークフロー

セグメンテーションを使用すると、Tableau で作業するデータアナリストと、Data 360 および接続されたマーケティング プラットフォームで作業するマーケティング担当者との間のコラボレーションを効率化できます。一般的なワークフローは次のようになります。

1. データ アナリストは、Tableau の Viz を使用して、マーケティング担当者に関連する有意義で実行可能な顧客データのサブセットを分析および特定します。
2. データ アナリストは、Tableau Viz からオーディエンス データのセグメントを作成して Data 360 に送信します。
3. マーケティング担当者は、Data 360 からセグメントにアクセスします。その後、セグメント データに基づいてアクションを起こすための計画を作成し、それを有効化対象に送信します。通常、有効化対象は、マーケティング チームがマーケティング キャンペーンを管理するために使用する [Data 360 for Marketing](https://www.salesforce.com/products/data-cloud-marketing/) などのマーケティング プラットフォームまたはツールです。
4. マーケティング担当者は、有効化対象からマーケティング キャンペーンを開始し、選択したプラットフォームからキャンペーンの結果を分析します。

### 詳細情報

セグメンテーションについて詳しくは、次の有用なリソースをご覧ください。

- [セグメンテーション](https://help.salesforce.com/s/articleView?id=sf.c360_a_create_segments.htm&type=5) (Salesforce ヘルプ) - Data 360 でのセグメンテーションと有効化について包括的に把握します。
- [セグメンテーションと有効化モジュール](https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-segmentation?trailmix_creator_id=mcguide2&trailmix_slug=customer-360-audiences-and-the-ethical-use-of-data) (Trailhead) - Data 360 を使用してマーケティング セグメントを作成、フィルタリング、有効化する方法を学びます。
- [セグメンテーション検索条件の例](https://help.salesforce.com/s/articleView?id=sf.c360_a_examples_of_segmentation_filters.htm&type=5) (Salesforce ヘルプ) - セグメンテーションの一般的な使用例を知ることができるほか、独自のセグメントを作成するためのヒントが得られます。
- [Data 360 とデータの倫理的使用の Trailmix](https://trailhead.salesforce.com/users/mcguide2/trailmixes/customer-360-audiences-and-the-ethical-use-of-data) (Trailhead) - Data 360 でマーケティング セグメントを構築する際に倫理的慣行を活用する方法について説明します。

## セグメンテーションの要件

### ライセンスの要件

データ アナリストが Tableau でセグメントを作成するには、Tableau Cloud の Creator ライセンスが必要です。

マーケティング担当者が Data 360 でセグメントをパブリッシュするには、以下が必要です。

- Developer、Enterprise、Performance、または Unlimited Salesforce エディション
- Data 360 のセグメンテーションと有効化のアドオン ライセンス (**注:** 2025 年 9 月をもって、このアドオン ライセンスは不要になりました)詳細については、[「2025 年 9 月から 11 月までの Data 360 ライセンス、クレジット、権限セットの変更」](https://help.salesforce.com/s/articleView?id=005131350&type=1 "Salesforce Data 360 ヘルプへのリンク")を参照してください。
- Data 360 標準パーミッション セットとマーケティング固有の適切なパーミッション (詳細については、「[Data 360 標準パーミッション セット](https://help.salesforce.com/s/articleView?id=sf.c360_a_userpermissions.htm&type=5)」を参照してください)
- (推奨) 顧客区分を有効化する場合は、「[Data 360 for Marketing](https://www.salesforce.com/products/data-cloud-marketing/)」を参照してください
- (オプション) Data 360 の Ad Audiences アドオン ライセンス (広告プラットフォームに対してセグメントをアクティベーションするため)

### データの要件

#### データ ソースと接続

セグメントを作成するには、[データ ソース](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm)でライブ データへの単一の[直接接続](https://www.tableau.com/ja-jp/blog/tableau-cloud-tips-extracts-live-connections-cloud-data) (抽出なし) を使用し、Viz で単一のデータ ソースを使用する必要があります。パブリッシュされたデータ ソース、複数の接続、複数のデータ ソースはサポートされていません。

#### データ モデルの構成

Data 360 でデータ モデルを構成する場合は、必ず次の事項を守ってください。

- プロファイル DMO に接続し、プロファイル DMO を \[データ ソース\] タブの一番左のテーブルとして設定する
- [プライマリ キー](https://help.salesforce.com/s/articleView?id=sf.c360_a_primary_key.htm&type=5)を 1 つだけ使用する

Tableau でデータ モデルを構成する場合は、必ず次の事項を守ってください。

- データ ソース内で 1 回だけ使用されるテーブルを使用する
- 論理レイヤーでは 1 つのテーブルのみを使用する (複数の論理テーブルはサポートされていません)
- ユニオンやカスタム SQL テーブルを含めない
- Data 360 の既存のリレーションシップと一致する、DMO 間の結合のみを使用する
- DMO 間の線形結合を使用し、各オブジェクトが単一のオブジェクトにのみ結合されるようにします (複数のオブジェクトを同じオブジェクトに結合するのではなく)。  
      
    たとえば、以下を実行するのではなく、  
    ![複数のテーブルを同じオブジェクトに接続する互換性のない結合の例](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/segments_joins1.png)  
      
    以下を実行します。  
    ![それぞれ単一のオブジェクトにのみ結合された 3 つのテーブルで構成される互換性のある結合の例](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/segments_joins2.png)
- フィールドのみを含む結合式 (単一テーブルからの計算と複数の結合はサポートされていません) と等号演算子 (他の演算子はサポートされていません) を使用する

Tableau のデータ モデルを Data 360 のデータ モデルに接続する場合、[Tableau の結合](https://help.tableau.com/current/pro/desktop/ja-jp/joining_tables.htm)を使用してモデルの必要な部分を再作成できます。

#### 認証

Tableau でセグメントを作成するには、Salesforce Data 360 コネクタを使用して、Tableau が Data 360 に接続できるようにする必要があります。Tableau サイトで Data 360 コネクタがまだ構成されていない場合は、[次のステップに従います](https://help.tableau.com/current/server/ja-jp/config_oauth_sfdc_cdp.htm)。

接続済みアプリで、次のスコープを追加します。

- Customer Data Platform のデータに対して ANSI SQL クエリを実行する (cdp\_query\_api)
- Customer Data Platform のプロファイル データを管理する (cdp\_profile\_api)
- Customer Data Platform の取り込み API データを管理する (cdp\_ingest\_api)
- Data 360 のデータに対してセグメンテーションを実行する (cdp\_segment\_api)

#### ユーザー パーミッションの要件

セグメントを作成するには、Salesforce 管理者と協力して、次のアプリケーション プログラミング インターフェイス (API) にアクセスできることを確認してください。

- [セグメントの作成 API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_cdp_ssot_segments.htm) への書き込みアクセス
- [Data 360 メタデータ API](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_metadata_api.htm) の読み取りアクセス

#### フィールドの要件

セグメントを作成するときは、フィルターでフィールドを使用します。これらのフィールドは、既存のデータベース フィールド (Tableau によって作成されたフィールドではなく) または[グループ](https://help.tableau.com/current/pro/desktop/ja-jp/sortgroup_groups_creating.htm)です。フィールドが他のデータ型にキャストされると、エラーが発生する可能性があります。

次のタイプのフィールドは、セグメント フィルターでサポートされていません。

- MEDIAN、PERCENTILE、または ATTR 集計によるメジャー
- 表計算
- 計算
- ビン
- セット、計算、または組み合わせフィールドに基づいたグループ
- Tableau で生成された次のようなフィールド
    
    - メタデータ フィールド (メジャー ネーム/値)
    - 生成されたマップに関連するフィールド (緯度と経度)
    - テーブル タイプ フィールド (オブジェクト テーブルまたは論理テーブルの数)
- 計算済みインサイト
- クラスタ

#### フィルターの要件

セグメントを作成すると、構成に基づいて複数のフィルターが適用されます。セグメント フィルターには、データ ソース フィルター、コンテキスト フィルター、ビュー フィルター、および Viz の選択に基づくフィルターの組み合わせを含めることができます。

定量的フィルターは以下に対して使用します。

- メジャー (集計の有無にかかわらず)
- 日付の範囲

個々の値が選択されたセグメントにはカテゴリ フィルターを使用します。

次のタイプのフィルターは、セグメントでサポートされていません。

- トップ フィルター、ワイルドカード フィルター、または条件フィルターを使用したカテゴ リフィルター
- 現在の日付を基準にしたフィルター (次の/最後の N の日と年以外を使用した)
- 現在の日付を基準にしたフィルター (現在の期間の日、月、年以外を使用した)
- 月/日/年を使用した日付フィルター
- 日付の切り捨てを使用した日付フィルター
- 日付時刻を別の日付時刻と正確に比較する日付フィルター

アンカー日付を指定した相対日付フィルターがサポートされています。

## エンゲージメント データを使用してセグメントを作成する

エンゲージメント データを使用して Tableau から Data 360 への顧客区分を作成するには、結合句を使用して Tableau で正しいモデリングを構成する必要があります。

単一の論理テーブル内で結合を使用し、Data 360 の \[データ モデル\] タブの関係で定義されているのと同じフィールドで結合します。

たとえば、Tableau で統合個人のメール エンゲージメント データを使用してセグメントを作成するには、データ モデルを構成し、次のように関係をマッピングします。

![メール エンゲージメント データと統合個人を使用したデータ モデル マッピング](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/UnifiedInd1.png)  
![メール エンゲージメント データと統合個人を使用したデータ モデル マッピング](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/UnifiedInd2.png)  
![メール エンゲージメント データと統合個人を使用したデータ モデル マッピング](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/UnifiedInd3.png) ![メール エンゲージメント データと統合個人を使用したデータ モデル マッピング](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/UnifiedInd4.png)

**注:** この例は説明のみを目的としています。Data 360 インスタンス内のデータが異なる関係を使用する場合があります。

## Tableau でのセグメントの作成

1. Tableau で、Viz 内のデータの目的部分を選択し、右クリックして \[セグメントを Salesforce にパブリッシュする\] を選択します。
    
    ![データの一部が選択され、\[セグメントを Salesforce にパブリッシュする\] メニュー オプションが選択された Viz](Img/TableauSegmentMenu.png)
2. \[Data 360 用のセグメントの作成\] ダイアログでセグメントを構成します。
    
    \[セグメント名\] が必要です。名前は文字で始める必要があり、英数字とアンダースコアのみを含めることができます。名前に連続したアンダースコアを含めたり、名前の最後にアンダースコア付けたりできません。また、スペースは使用できません。Data 360 では、\[セグメント名\] フィールドで指定した名前と、セグメントを作成したときのタイムスタンプが、セグメント名として表示されます。
    
    ダイアログにフィルターを追加すると、フィルター フィールド名が \[ルール\] の下に表示されます。
    
    ルールの上にカーソルを置くと、そのルールが構築されたフィルターやマークの選択などの詳細が表示されます。複数のルールが同じフィールドでフィルタリングされる場合がありますが、ルールの起源について詳しく知ることで、重複を識別するのに役立ちます。
    
    各フィルターを追加すると、セグメントの母集団数が表示されます。母集団数は、フィルター条件を満たす個々のデータ ポイント (通常は顧客) の数を表します。母集団数を使用して、その数が Tableau と Data 360 で同じであることを確認することで、セグメントが期待どおりに機能していることを検証できます。Tableau は Viz 内のすべての個々のレコードをカウントしますが、セグメントでは別々の個人のみをカウントします。Tableau Viz 内の個別の個人 (セグメント数と一致する ) を表示するには、Count Distinct (COUNTD) 集計関数を使用します。
    
    ルールを追加すると、その詳細が \[説明\] に事前に入力されます。説明は必要に応じて編集できますが、最大文字数は 255 文字です。説明は任意ですが、追加すると Data 360 でセグメントを見つけやすくなります。
3. \[作成\] をクリックします。セグメントが作成されると、Data 360 でセグメントを表示するためのリンクを含む確認メッセージが表示されます。
    
    ![セグメントがパブリッシュされたことを示す確認メッセージと、Data Cloud でセグメントを表示するためのリンク](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/SegmentToast.png)
    
    \[作成\] をクリックした後にエラーが発生した場合は、[Data 360 にパブリッシュするための要件](#Requirem)を満たしていることを確認し、[組織の Salesforce インスタンスのステータスをチェック](https://help.salesforce.com/s/articleView?id=000384755&type=1)してください。
4. 確認メッセージで、\[Data 360 で表示\] をクリックします。
    
    Tableau で作成されたセグメントの場合、Data 360 で \[セグメント名\]、\[説明\]、\[パブリッシュのスケジュール\] を変更できます。これを行うには、\[Edit Properties (プロパティの編集)\] をクリックします。
    
    セグメントのルールをパブリッシュ後に変更することはできません。代わりに、[Data 360 でセグメントを削除](https://help.salesforce.com/s/articleView?id=sf.c360_a_delete_segment.htm&type=5)して、Tableau で新しいセグメントを作成する必要があります。
5. マーケティングチームは Data 360 から[セグメントを適切なアクティベーションターゲットにパブリッシュ](https://help.salesforce.com/s/articleView?id=sf.c360_a_publish_segment.htm&type=5)することができます。