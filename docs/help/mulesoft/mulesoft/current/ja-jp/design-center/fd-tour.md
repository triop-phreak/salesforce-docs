---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 97324134b140529340c731ea08ee8e33c3abab916cbb5ab43d35c4c86a788347
title: "Flow Designer ツアー:page-support-status: eolScheduled"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/fd-tour.md
canonical_url: https://docs.mulesoft.com/jp/design-center/fd-tour
source_site: docs.mulesoft.com
content_type: documentation
content_hash: de58a7b41ef8658913e381b28d1880b1265edc27e5b7c92b0c38429d5692baed
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# Flow Designer ツアー:page-support-status: eolScheduled

視覚的な指向性をもつ Flow Designer は、Mule アプリケーションを視覚的に構築するためのツールであり、これにより、データが各フローをどのように移動するかを端から端まで確認できます。

## [](#flow-designer-インターフェースの機能)Flow Designer インターフェースの機能

Flow Designer の機能は 5 つの領域に整理されます。

![FD annotated](/mulesoft/current/ja-jp/design-center/_images/FD-annotated.png)

Figure 1. Flow Designer インターフェースの 5 つの領域

1. キャンバス
    
    ここでプロジェクトのフローを作成します。
    
    キャンバスの左上隅にプロジェクトとフローの名前があります。
2. ペイン
    
    上部のアイコンをクリックすると ​**\[Project (プロジェクト)\]**​ ペインが開き、プロジェクトのフロー、使用されている設定、および定義済みのすべてのグローバルデータ型が表示されます。
    
    下部のアイコンをクリックすると ​**\[Dependencies (連動関係)\]**​ ペインが開き、プロジェクトの連動関係が表示されます。
    
    開いているペインのアイコンをクリックすると、ペインを非表示にすることができます。ペインを再度表示するには、いずれかのアイコンをクリックします。
    
    再利用可能な設定とは?
    
    別のシステムに接続されるカードを追加する場合、Flow Designer でそのシステムを検索および認証できる方法を指定します。たとえば、Database カードをフローに追加する場合、データベースの種別、データベースのホスト、他の接続情報、および認証方法を指定する必要があります。この情報のセットを​_設定_​と呼びます。1 つの Database カードを追加した後、次の Database カードを追加すると、そのカードではデフォルトで同じ設定が使用されます。ただし、これは変更できます。\[Project (プロジェクト)\] ペインの再利用可能な設定のリストは、プロジェクトで作成した設定のうち、追加のカードで使用できるすべての設定のリストです。
    
    データ型とは?
    
    データ型は、フローで使用するデータの形式を示します。ローカルデータ型は特定のカード内で定義されます。グローバルデータ型はプロジェクトに対して定義され、複数のカードで再利用できます。グローバルデータ型の作成および使用方法の例は、​[「Flow Designer での最初の Mule アプリケーションの作成」](https://docs.mulesoft.com/jp/design-center/salesforce-to-twilio)​を参照してください。
    
    連動関係とは?
    
    連動関係はフローで使用する任意のコネクタ、コアの Mule Runtime コンポーネント、API、またはモジュールです。このいずれかのオブジェクトをフローに最初に追加する場合、その最新バージョンを追加します。その後、フローでこのオブジェクトを再度使用するたびに、同じバージョンを使用します。Exchange 内のオブジェクトが更新される場合があります。この更新のメリットをフローで利用する必要がある場合、フローで使用しているオブジェクトのバージョンを更新できます。
3. ツールバー
    
    ここでは、プロジェクトの変更を元に戻したり、やり直したりできるほか、プロジェクトのダウンロードや、キャンバスのズームレベルの変更ができます。
4. コントロールバー
    
    ここでは、アプリケーションをテスト目的で実行できるほか、アプリケーションを別の環境にデプロイできます。
5. **\[Problems (問題)\]**​ タブと ​**\[Logs (ログ)\]**​ タブ
    
    最初のタブをクリックすると、プロジェクトに存在するすべてのエラーのリストが表示されます。表示されたエラーをクリックすると、エラーの発生場所を開くことができます。
    
    2 番目のタブをクリックすると、プロジェクトのログファイルが表示されます。アプリケーションの実行の問題をトラブルシューティングする場合、このファイルが役立つ可能性があります。

## [](#フローの外観)フローの外観

単一のフローで構成される Mule アプリケーションの例を次に示します。

![fd annotated 2](/mulesoft/current/ja-jp/design-center/_images/fd-annotated-2.png)

Figure 2. 「Flow Designer での最初の Mule アプリケーションの作成」のフロー例のカード

この例のカードは次のコアコンポーネントとコネクタを表します。

1. Salesforce Connector の Subscribe Topic 操作
2. Set Variable コアコンポーネント
3. Choice コアコンポーネント
4. Database Connector の SELECT 操作の 2 つのインスタンス
5. Transform コアコンポーネント
6. HTTP Connector の HTTP Request 操作
7. Transform コアコンポーネントのもう 1 つのインスタンス
8. Twilio Connector の Send Message 操作

このフローの作成方法と各カードの機能についての詳細は、​[「Flow Designer での最初の Mule アプリケーションの作成」](https://docs.mulesoft.com/jp/design-center/salesforce-to-twilio)​を参照してください。

フローの最初のカードはトリガーカードです。これは、フロー内のデータの移動を開始するために使用するコネクタと操作を表します。

フローの最後にカードを追加するには、前のカードに続くプラス記号をクリックします。

2 つのカードの間にカードを追加するには、それらの間に表示されている矢印の上にマウスポインターを置きます。矢印がプラス記号に変わったら、それをクリックします。