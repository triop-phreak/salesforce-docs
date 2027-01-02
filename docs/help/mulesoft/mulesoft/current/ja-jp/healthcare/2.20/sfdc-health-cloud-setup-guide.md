---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 87679b87d7d268ef0a6c15e5c2b0c32f81d163784dc43a298a33543cccd85598
title: アクセラレーター設定ガイド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/healthcare/2.20/sfdc-health-cloud-setup-guide.md
canonical_url: https://docs.mulesoft.com/jp/healthcare/2.20/sfdc-health-cloud-setup-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d081f95fcf76a44b603c5af116eba08ec5a187c566db659b14d9b40a46e802b7
description: MuleSoft Documentation Site
products:
  - Healthcare
release: "2.20"
latest: false
---
# アクセラレーター設定ガイド

## [](#salesforce-health-cloud-個人取引先の有効化)Salesforce Health Cloud - 個人取引先の有効化

Health Cloud では、さまざまな方法で患者を表します。このテンプレートでは、Health Cloud の患者は​_個人取引先_​として表される必要があります。

そのための一般的な手順を次に示します。詳細は、Salesforce 担当者にお問い合わせください。

- 組織で個人取引先を使用できるように Salesforce 担当者に依頼してください。
- \[設定\] から、\[クイック検索\] ボックスに「カスタム設定」と入力し、\[カスタム設定\] を選択します。
- カスタム設定のリストで、\[個人取引先を使用\] カスタム設定の横にある \[管理\] をクリックします。
- **\[編集\]**​ の横にある \[個人取引先を使用\] をクリックします。
- \[有効化\] を選択します。個人取引先が有効になったら、プロファイルに割り当てます。Health Cloud での患者の表現についての詳細は、添付された [ドキュメント](https://developer.salesforce.com/docs/atlas.en-us.health_cloud.meta/health_cloud/admin_person_account_overview.htm)​を参照してください。

## [](#salesforce-接続アプリケーション)Salesforce 接続アプリケーション

このアクセラレーターは、MuleSoft の Salesforce Composite Connector を使用して、1 つのトランザクションで複数の Salesforce オブジェクトに対して自動更新/挿入を実行します。これには、Salesforce の「接続アプリケーション」が必要です。接続アプリケーションを作成するには、Salesforce ドキュメントの手順を参照してください。

接続アプリケーションを作成するには、Salesforce ドキュメントの [手順](https://help.salesforce.com/articleView?id=connected_app_create.htm&type=5)​を参照してください。

## [](#salesforce-オブジェクトの参照更新権限の有効化)Salesforce オブジェクトの「参照・更新」権限の有効化

Spring 2021 以降のバージョンの Health Cloud データモデルの取引先責任者オブジェクトのいくつかの項目では、「参照・更新」権限が有効になっている必要があります。アクセスを有効にするプロセスは、次のとおりです。

- 組織にログイン -→ \[設定\] -→ \[プロファイル\] -→ \[システム管理者\] -→ \[オブジェクト設定\]
- 項目の「参照・更新」アクセス権を有効にするために編集するオブジェクトを選択する
- 編集する項目を識別し、「参照」および「更新」アクセス権のチェックボックスをオンにする

例:

ログイン > \[設定\] > \[プロファイル\] > \[オブジェクト設定\] > \[取引先責任者\] > \[編集\] > 「編集」および「参照」アクセス権のチェックボックスをオンにする

## [](#hl7-connector-カスタムセグメントの定義)HL7 Connector - カスタムセグメントの定義

このアクセラレーターは、MuleSoft の HL7 Connector を使用します。特定メッセージ構造のカスタムセグメントを使用する必要がある場合、次の手順を実行してください。

- HL7 スキーマ定義は、hl7-schemas-4.1.1.jar ファイル内で配布され、HL7 Connector パッケージ内に組み込まれます。次のファイルを src/main/resources の場所にあるフォルダーにコピーします。
    
    - メッセージ構造スキーマファイル - ​ADT\_A31​.esl など
    - ベース定義ファイル - basedefs.esl
    - イベントメッセージマップファイル - event-message.yaml
- カスタムセグメントが含まれるようにメッセージ構造スキーマファイル (​ADT\_A31​.esl など) を変更するか、ニーズに合わせて既存のセグメントを変更します。
- セグメント定義の変更が含まれるように basedefs.esl ファイルを変更します。

ADT メッセージを Salesforce Health Cloud に保存するための [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-adt-api/)​ には、カスタムセグメント処理の例が表示されます。実装テンプレートの src/main/resources/config/hl7/v​2\_2​ フォルダーを確認してください。このフォルダーには、カスタムセグメント ​`ZG1`​ を処理するために必要な変更が含まれます。

HL7 Connector についての詳細は、 [ドキュメント](https://docs.mulesoft.com/connectors/hl7/hl7-connector)​を参照してください。

## [](#maven-pom-の親)Maven POM の親

Maven [POM 親](https://anypoint.mulesoft.com/exchange/org.mule.examples/accelerator-pom-parent-src/)​設定では、いくつかのグローバル設定およびリポジトリ参照に加えて、アプリケーションで使用されるすべての MuleSoft コネクタとモジュールのバージョンを定義します。POM 親ファイルを変更する方法については、 [Exchange ドキュメント](https://anypoint.mulesoft.com/exchange/org.mule.examples/accelerator-pom-parent-src/)​を参照してください。

## [](#関連情報)関連情報

- [前提条件](https://docs.mulesoft.com/jp/healthcare/2.20/prerequisites)
- [MuleSoft Accelerator for Healthcare](https://docs.mulesoft.com/jp/healthcare/2.20/)