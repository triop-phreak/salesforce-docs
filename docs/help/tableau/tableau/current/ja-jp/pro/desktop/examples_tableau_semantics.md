---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5703b8c9bffe1f64da57b7b081445c4ac7808b1220f6c9171de076300ffe2c6
title: Tableau セマンティク
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_tableau_semantics.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_tableau_semantics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac82942cb9164e9086e50b2a732f62a6eafe74203537fe8c48b4e4a37733975b
description: Connect Tableau to Tableau Semantics models in Data 360 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Tableau セマンティク

> [!WARNING]
> 
> 2025 年 10 月 14 日以降、「Data Cloud」は「Data 360」というブランド名に変わりました。この変更の途上では、アプリケーションやドキュメントに「Data Cloud」と表示されることがあります。名前は新しいですが、機能と内容は変更されていません。

Data Cloud と Tableau Next は、[Tableau セマンティク](https://www.tableau.com/ja-jp/blog/what-is-tableau-semantics) プラットフォームを使用したセマンティク モデルの作成をサポートしています。詳細については、「[Tableau セマンティクでのセマンティク モデルの作成](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5)」と「[セマンティク モデルについて](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5)」を参照してください。

これらのセマンティク モデルは、Data Cloud および Tableau Next 内で直接使用するか、Tableau のデータ ソースとして使用することができます。

Tableau セマンティク コネクタは、Tableau Desktop 2025.2 でリリースされました。このコネクタは、Data Cloud または Tableau Next で作成された Tableau Semantic のモデルに Tableau をシームレスに接続します。コネクタは Tableau Desktop および Tableau Cloud で利用できます。

## Tableau Cloud または Tableau Desktop で接続する

Tableau Cloud または Tableau Desktop (バージョン 2025.2 以降) で Tableau セマンティク モデルに接続するには、次の手順を実行します。最初のステップは、Data Cloud コネクタの場合と同じです。

1. **\[データ\]** メニュ―を開き、**\[新しいデータ ソース\]** を選択します。(Tableau Desktop を起動したばかりの場合は、このステップを無視してください。)
2. **\[接続\]** ペインの **\[サーバーへ\]** セクションで、**\[Tableau セマンティク\]** を選択します。
3. ログインし、プロンプトが表示されたらアクセスを許可します。
    
    > [!TIP]
    > 
    > インスタンス URL は、`login.salesforce.com` や「lightning」を含む URL ではなく、`https://mycompany.my.salesforce.com` などの名前の付いた URL である必要があります。インスタンス URL は、Salesforce の \[設定\] の \[マイ ドメイン\] ページにあります。Salesforce 組織内から: **歯車アイコン** (設定) をクリックします。クイック検索ボックスで、**\[マイ ドメイン\]** を検索して選択します。**\[現在のマイ ドメインの URL\]** フィールドを見つけます。
4. \[データ スペース\] を選択します。

## Tableau Server への接続

[「Tableau Server を Salesforce Data Cloud に接続する」](https://help.tableau.com/current/server/ja-jp/config_oauth_sfdc_cdp.htm)の関連する手順に従ってください。

## Tableau セマンティク コネクタを使用する

セマンティク モデルには、定義上、データ以外のものも含まれています。モデルに含まれるセマンティク情報も、コネクタでセマンティク メタデータ クエリを使用して取得されます。セマンティク クエリでは、データの取得方法 (結合のタイプ、集計方法など) を指定する代わりに、必要なデータを要求して、残りをソースのセマンティク モデルに任せるクエリ構文を使用します。

Tableau セマンティクでは、機能がソース データ モデルに大きく依存するため、抽出を使用できません。

セマンティク コネクタの機能は、標準コネクタとは若干異なります。セマンティク データ ソースを使用すると、Tableau の一部の機能が影響を受けます。これは、[キューブ データ ソースを使用する場合](https://help.tableau.com/current/pro/desktop/ja-jp/cubes.htm#tableau-features-that-are-affected-when-you-use-a-cube-data-source)の機能の制限や違いに似ており、ソース テクノロジーによって維持される制御によるものです。

ほとんどの機能は期待どおりに動作しますが、いくつかの場所では動作が異なります。セマンティク モデルの上に Tableau 機能を重ねることができる場合がありますが、Tableau 機能が完全にブロックされている場合もあります。

次のような多くのセマンティク機能は正常に機能します (ただし、これらに限定されません)。

- ビン
- 計算フィールド - いくつかの制限あり: ATTR とユーザー関数は使用できません
- カスタム日付
- フィールドの複製 - いくつかの制限あり: コピーの編集は、セマンティク モデルからの計算では使用できません
- フィールドのプロパティ - メジャーとディメンションとの変換、または連続と不連続との変換
- 地理的フィールド
- グループ
- フィールドの非表示
- 階層
- URL フィールドのイメージの役割
- データ ペインをテーブルまたはフォルダごとに整理する
- フィールド メンバーの別名の再作成
- フィールド名の変更
- 並べ替え
- 既定の色と形状の設定
- フィールドの分割

Tableau セマンティク コネクタを使用するデータ ソースは、Tableau Cloud または Tableau Server にパブリッシュできます。

### レイヤー化された機能

Tableau の機能によっては、セマンティク モデル ソースの上に重ねることができるものがあります。これは通常、セマンティク モデルで作成された機能に適用されますが、Tableau で変更できます。

元々はセマンティク モデルによって作成されていて、Tableau で拡張 (作成、編集、または変更) できる機能には、次のものがあります。

- **フィールドの説明**は、ローカルで編集または作成できます。
- **既定の集計**はセマンティク モデルから取得しますが、Tableau で変更できます。これは、フィールドが Tableau Viz で使用される場合の既定の集計にのみ影響します。
- Viz 内のすべての並べ替えと同様に、**既定の並べ替え**は Tableau によって実行され、ソースには送信されません。
- **数値形式**はセマンティク モデルから取得しますが、Tableau で変更できます。
- **データ型の変更**は、フィールドの取得元に応じて許可される場合があります。
    - セマンティク モデルのフィールドの場合、ユーザーは Tableau ではなくソースでデータ型を変更する必要があります
    - Tableau で作成されたフィールドの場合は、Tableau でデータ型を変更できます。
- セマンティク モデル ソースから取得した**パラメーター**は引き続き使用でき、新しいパラメーターは Tableau にローカルで追加できます。

これらのセマンティク定義を参照元モデルで変更する場合、Tableau がローカル制御を要求しているため、更新は Tableau に引き継がれません。ソース モデルの定義に戻すには、定義をクリアまたは元に戻します (並べ替えをクリアする、フィールド名を元に戻すなど)。フィールドの説明やパラメーターの取得などの場合は、フィールドの説明をクリアするかパラメーターを削除してから、データ ソースを更新または再読み込みします。

### セマンティク モデルで制御される機能

機能によっては、セマンティク モデルの定義が優先され、Tableau のカスタマイズを妨げることがあります。これに該当するのは通常、データ型の変更など、セマンティク固有の機能です。Tableau はセマンティク モデルの定義を尊重し、ローカルでの変更を許可していません。

セマンティク コネクタの使用時に使用できない機能:

- **セット**は Tableau では作成できず、セマンティク モデルで作成されたセットは Tableau で使用できません。
- **組み合わせフィールド**は Tableau では作成できず、セマンティク モデルで作成された組み合わせフィールドは Tableau で使用できません。
- **データ型の変更**は、フィールドの取得元に応じて許可される場合があります。
    - セマンティク モデルのフィールドの場合、ユーザーは Tableau ではなくソースでデータ型を変更する必要があります
    - Tableau で作成されたフィールドの場合は、Tableau でデータ型を変更できます。
- **カスタム カレンダー**は使用できません。
- セマンティク コネクタが集計データを Tableau に渡すため、**非集計メジャー**は使用できません。
- セマンティク コネクタが集計データを Tableau に渡すため、**参照元データ**は表示できません。
- ピボットやユニオン後の不一致フィールドのマージなどの**データ変換**機能は使用できません。
- **コンテキスト フィルター**は作成できませんが、他のフィルター タイプは作成できます。
- **ATTR()** 関数や**ユーザー関数**など、特定の計算は使用できません。

また、データ ソース全体として、次のような一部の機能も使用できません。

- データ ブレンド
- データ ソースの抽出
- データ ソースの置換

セマンティクとして考えられるものや、明らかにセットに結びついているもの以上のセットを持っていない場合は、いくつかの影響が生じます。Tableau のネイティブ機能の中には、バックグラウンドのセットに依存しているものがあります。セマンティク コネクタでセットを使用できない場合、一部の追加機能が Tableau で使用できなくなります。そのような機能には以下が含まれます。

- フィルター アクション
    - フィルター アクションによって参照元セットが作成される場合がありますが、無効になります。
- \[保持\]/\[フィルターを除外する\] オプション
- ダッシュボードで Viz をフィルターとして使用する
- ツールヒント内 Viz フィルター