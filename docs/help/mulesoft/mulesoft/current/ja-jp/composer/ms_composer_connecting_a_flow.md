---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3874c8250d2c1bf9b31d3eb85b4fdbfa3cd97135db3f9f543e70d3cc67fa04d9
title: フローの接続
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer/ms_composer_connecting_a_flow.md
canonical_url: https://docs.mulesoft.com/jp/composer/ms_composer_connecting_a_flow
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8161f8ca83647e1f3d804268e8962034cb86bc30b549a9f0b7429f9af018fe92
description: MuleSoft Documentation Site
products:
  - Composer
latest: true
---
# フローの接続

コンポーザーの​_接続_​は、コネクタと、関連付けられたユーザーまたはシステムログイン情報を使用してシステムに接続する設定です。別のステップで接続を使用して、特定のタスク (システムへの接続、トリガーの確認、データの取得や操作など) を実行できます。

## [](#connections-接続-ページへのアクセス)\[Connections (接続)\] ページへのアクセス

**\[Connections (接続)\]**​ ページにアクセスするには、​**\[Composer (コンポーザー)\]**​ ホームページのナビゲーションペインで ​**\[Connections (接続)\]**​ をクリックします。

**\[Connections (接続)\]**​ ページでは、次の操作を実行できます。

- 接続を選択し、現在その接続を使用しているすべてのフローを表示する。
- [接続を変更する](#change-a-connection)​。
- [接続を修正する](#repair-a-connection)​。
- [接続を削除する](#delete-a-connection)​。
- 接続の名前を変更する。

**\[Connections (接続)\]**​ ページにアクセスするには、​**\[Composer (コンポーザー)\]**​ ホームページのナビゲーションペインで ​**\[Connections (接続)\]**​ をクリックします。

## [](#change-a-connection)接続を変更する

トリガーやアクションの接続は、すべてのステップ (フローレベル) または個別のステップで変更できます。たとえば、Salesforce Sandbox 組織への接続を使用してフローを作成し、フローのテストが完了した後で本番組織を使用するようにトリガーやアクションの接続を変更できます。

同じシステム種別にアクセスする接続のみを変更できます。たとえば、Workday 接続を Google スプレッドシート接続に変更することはできません。

接続を変更する手順は、次のとおりです。

1. フローを開きます。
2. Sandbox に接続するトリガーやアクションの変更アイコンをクリックします。
    
    ![\[Change the Connection (接続を変更)\] ボタン](_images/change-connection.png)
3. 接続を既存の接続または新しい接続に変更します。
    
    - 接続を既存の接続に変更する場合、次の操作を実行します。
        
        1. 変更先の接続を選択します。
        2. この特定の接続を使用するすべてのステップの接続を変更する場合、​**\[Change all instances of XXX to XXX in this flow (XXX のすべてのインスタンスをこのフローの XXX に変更)\]**​ を選択します。
        3. **\[Change (変更)\]**​ をクリックします。
        4. **\[Confirm (確認)\]**​ をクリックします。
    - 接続を新しい接続に変更する場合、次の操作を実行します。
        
        1. **\[Add New (Connector Name) Connection (新しい (コネクタ名) 接続を追加)\]**​ をクリックします。
        2. **\[Connection Display Name (接続表示名)\]**​ 項目の値を入力します。
        3. この特定の接続を使用するすべてのステップの接続を変更する場合、​**\[Change all instances of current connection to the new connection in this flow (現在の接続のすべてのインスタンスをこのフローの新しい接続に変更)\]**​ を選択します。
        4. **\[Connect (接続)\]**​ をクリックします。
        5. ダイアログボックスで、システムにログインしてアクセスを許可します。

## [](#repair-a-connection)接続を修正する

OAuth 接続が失われた場合、アクセストークンを更新して接続を修正できます。

接続を修正する手順は、次のとおりです。

1. フローを開きます。
2. **\[Edit (編集)\]**​ をクリックします。
3. 修正が必要なトリガーやアクションの変更アイコンをクリックし、​**\[Change Connection (接続を変更)\]**​ をクリックします。
4. **\[Repair (修正)\]**​ をクリックします。

## [](#delete-a-connection)接続の削除

特定の接続が不要になった場合、削除できます。

接続を削除する手順は、次のとおりです。

1. [新しいフローを作成](https://docs.mulesoft.com/jp/composer/ms_composer_using_a_flow_and_creating_trigger#create-a-flow)​するか、既存のフローにステップを追加します。
2. 新しいフローを作成する場合、次の操作を実行します。
    
    1. フローを起動するコネクタまたはシステムを選択します。
    2. **\[What Should Start This Flow? (このフローを開始する要素)\]**​ ウィンドウで、歯車アイコンをクリックします。
3. 既存のフローにステップを追加する場合、次の操作を実行します。
    
    1. フローを起動するコネクタまたはシステムを選択します。
    2. **\[Next Step (次のステップ)\]**​ ウィンドウで、歯車アイコンをクリックします。
4. **\[Manage <Connector Name> Connections (<コネクタ名> 接続を管理)\]**​ ウィンドウで、削除する接続の横にあるゴミ箱をクリックします。  
    選択した接続を削除することを確認するメッセージが表示されます。ウィンドウが表示され、現在その接続を使用しているフローのリストが表示されます。接続の状況に応じて、実行する操作が異なります。  
    
    - どのフローでも使用されていない場合、接続を削除できます。
    - 非アクティブなフローで使用されている場合、この接続を使用している非アクティブなフローの名前と数が記載されたリストが表示されます。この接続を削除すると、リストに記載されたフローの影響します。非アクティブなフローを再び開いた場合は、​[新しい接続を選択](#change-a-connection)​する必要があります。
    - アクティブなフローと非アクティブなフローで使用されている場合、この接続を使用しているアクティブなフローと非アクティブなフローの名前、数、状況が記載されたリストが表示されます。接続を削除することを選択すると、再度の確認が表示されます。接続を削除する前に、コンポーザーで最初にフローの停止が試みられます。
5. **\[Delete (削除)\]**​ をクリックします。  
    接続が削除されます。

## [](#関連情報)関連情報

- [MuleSoft Composer: 概要](https://docs.mulesoft.com/jp/composer/ms_composer_overview)
- [MuleSoft Composer: はじめに](https://docs.mulesoft.com/jp/composer/ms_composer_prerequisites)
- [Composer Connector リファレンス](https://docs.mulesoft.com/jp/composer/ms_composer_reference)