---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a595f1503e786c3c09340ec9c80be7d6410dc359ebdf5f91fe37f7ea5fcd25aa
title: Tableau サイトでできること
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/web_author_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/web_author_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00270e2f7de3beabfc5d04f96eb8ca2903c1e59b9913f61835682c650be4f954
description: Understand what you can do with a Tableau site on Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Tableau サイトでできること

Tableau サイトは Web 上のプライベートなワークスペースで、ここではデータのインサイトを共有したり、同僚と共同作業したりできます。特定のアクセス レベルがあれば、Web 上でのデータへの接続やワークブックの作成、または Tableau Desktop で作成されたデータ ソースやワークブックへの接続を行うことができます。サイト ロールにより Tableau サイトで実行可能な内容が設定されます。

## サイトとは

Tableau サイトとは、チームがデータ ソースやワークブックをパブリッシュして互いに共有する場所です。

Tableau では、サイトという言葉を、他のサイト (ユーザー、グループ、コンテンツの集まり) から壁で守られている、ユーザー、グループ、およびコンテンツ (ワークブック、データ ソース) の集まりを意味するために使用します。

サイト ユーザーは、管理者から付与されるアクセス権に応じ、1 つのサイトまたは複数のサイトにサインインできる場合があります。サインインすると、アクセス可能なプロジェクトやコンテンツを表示できます。

## Tableau Desktop でサイトが機能するしくみ

Tableau Desktop と Tableau サイトは連携するように構築されています。Tableau Desktop ではデータに接続し、ワークブック、ストーリー、ダッシュボードを構築できます。インサイトを他のユーザーと共有する場合、Tableau サイトにワークブックやデータ ソースをパブリッシュできます。

Tableau サイトでは、パブリッシュされたビューを表示して、操作および編集することができます。Tableau サイトを使用して、Tableau Desktop でワークブックを検索および編集することもできます。

## Web でできること

サイト ロールとコンテンツ パーミッションにより、Web 上の Tableau で表示して実行できる内容が決まります。2018.1 より、Tableau サイト ロールは、Creator、Explorer、または Viewer です。各サイト ロールの詳細については、[「Tableau の価格」](https://www.tableau.com/ja-jp/pricing)で権限のグリッドを参照してください。

**サイト ロールがわからない場合**確認するには、イニシャルまたはプロフィール写真があるサイト右上隅のアイコンを選択し、**\[マイ アカウントの設定\]** を選択します。**サイト ロール**からは、ユーザーが Creator、Explorer、または Viewer であるかがわかります。

一般的に、

**Creator は以下を実行できます。**

- ブラウザーでデータへの新しい接続を作成する
- ワークブック (.twb ファイルと .twbx ファイル) をアップロードする
- ブラウザーまたは Tableau Desktop からデータ ソースおよびワークブックを構築およびパブリッシュする
- パブリッシュされたワークブックをブラウザーまたは Tableau Desktop で開き、編集する
- 新しいデータ フローの作成と既存のフローの編集
- ダッシュボード スターターを使用する (Tableau Cloud のみ)
- Explorer や Viewer (ビューアー) が実行可能な他のすべての内容

**Explorer \*は以下を実行できます。**

- パブリッシュされたサイト上のデータ ソースに接続し、新しいワークブックを作成する
- パーソナル スペースに新しいワークブックを保存する
- データを含むワークブックまたはその他のコンテンツをパーソナル スペースにダウンロードします。
- パブリッシュされたワークブックのデータを編集および分析する (パーミッションに応じて、\[保存\] か \[名前を付けて保存\] かのオプションが変わります。\[名前を付けて保存\] が使用可能な場合、ワークブックはパーソナル スペースに保存できます。)
- データ アラートを作成する
- 他のユーザーのサブスクリプションを作成する
- Viewer (ビューアー)が実行可能な他のすべての内容

\*ユーザー レベルの Explorer (パブリッシュ可能) は、Tableau Desktop からサイトに新しいコンテンツをパブリッシュしたり、既存のパブリッシュされたデータ ソースから新しいコンテンツを作成およびパブリッシュしたりできるものの、外部データへの接続や新しいデータ ソースの作成は行えない Explorer を指します。

**Viewer (ビューアー)は以下を実行できます。**

- 他のユーザーが作成したパブリッシュされたビューやカスタム ビューを表示する
- フィルターと凡例、並べ替え、ツールヒントを使用してビュー内のデータを探索する
- 共有、コメント、コンテンツのダウンロード (パーミッションに応じ、オプションは変化します)

詳細については、[「Tableau Web ビューでできること」](https://help.tableau.com/current/pro/desktop/ja-jp/viewer_tut.htm)を参照してください。