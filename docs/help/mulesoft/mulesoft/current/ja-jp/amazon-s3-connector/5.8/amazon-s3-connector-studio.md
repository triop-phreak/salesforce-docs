---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3297f3e9baaf9a691b355f8542749dd8ec09d7bf9062902e9c5b597436a581cc
title: Anypoint Studio を使用した Amazon S3 Connector 5.8 の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-s3-connector/5.8/amazon-s3-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/amazon-s3-connector/5.8/amazon-s3-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 738eee2b9a003b7708a7421bd87a93e0e8b5d35b228c740ee8bc5c1a7ed2ed71
description: MuleSoft Documentation Site
products:
  - Amazon S3 Connector
release: "5.8"
latest: false
---
# Anypoint Studio を使用した Amazon S3 Connector 5.8 の設定

Anypoint Studio (Studio) エディターは、Mule アプリケーション、プロパティ、および設定ファイルの設計と更新に役立ちます。

Studio でコネクタを追加および設定する手順は、次のとおりです。

1. [Mule プロジェクトを作成します](#create-mule-project)​。
2. [コネクタを Mule プロジェクトに追加します](#add-connector-to-project)​。
3. [コネクタのフローのソースを設定します](#configure-source)​。
4. [フローにコネクタの操作を追加します](#add-connector-operation)​。
5. [コネクタのグローバル要素を設定します](#configure-global-element)​。

[「アプリケーションログの表示」](#view-app-log)​で説明されているように、コネクタを実行するときに、リアルタイムでアプリケーションログを表示して問題を確認できます。

Studio で初めてコネクタを設定する場合は、​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)​を参照してください。 このトピックを参照した後、コネクタ項目についての詳細情報が必要な場合は、​[「Amazon S3 リファレンス」](https://docs.mulesoft.com/jp/amazon-s3-connector/5.8/amazon-s3-connector-reference)​を参照してください。

## [](#create-mule-project)Mule プロジェクトを作成する

Studio で、コネクタを追加および設定する新しい Mule プロジェクトを作成します。

1. Studio で、​**\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\]**​ を選択します。
2. Mule プロジェクトの名前を入力して、​**\[Finish (完了)\]**​ をクリックします。

## [](#add-connector-to-project)コネクタを Mule プロジェクトに追加する

Amazon S3 を Mule プロジェクトに追加して、XML コードにコネクタの名前空間およびスキーマの場所を自動的に入力し、プロジェクトの ​`pom.xml`​ ファイルに必須の連動関係を追加します。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
2. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ ウィンドウで、検索項目に「​`amazon s3`​」と入力します。
3. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[Amazon S3\]**​ をクリックします。
4. **\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。

Studio でコネクタを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#configure-source)ソースの設定

ソースは、指定された条件が満たされたときにフローを開始します。 次のソースのいずれかを Amazon S3 で使用するように設定できます。

- **On Deleted Object**
    
    Amazon S3 オブジェクトが削除されたときにアプリケーションへのアクセスを開始する
- **On New Object**
    
    Amazon S3 オブジェクトが作成されたときにアプリケーションへのアクセスを開始する

たとえば、​**\[On Deleted Object\]**​ ソースを設定する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Amazon S3\] > \[On Deleted Object\]**​ を選択します。
2. **\[On Deleted Object\]**​ を Studio キャンバスにドラッグします。
3. **\[On Deleted Object\]**​ 設定画面で、必要に応じて ​**\[Display Name (表示名)\]**​ 項目の値を変更します。
4. 次の項目の値を指定します。
    
    - **Bucket name (バケット名)**​  
        中止するマルチパートアップロードが含まれるバケットの名前
    - **Notification queue name (通知キュー名)**​  
        S3 バケットで新しいオブジェクトが作成または削除されたときにユーザーに通知するために使用する Amazon SQS キューの名前。 省略した場合、MULE-S3-TRIGGER-<event-type>-QUEUE-<'bucket-name'> のプレフィックスでデフォルトのキュー名が作成されて使用されます。even-type は NEW または REMOVED のどちらかになります。 NOTE: デフォルトキューが (未指定時に) 作成され、ソースが SQS:Received を使用してイベント通知コネクタをポーリングするため、sqs:CreateQueue、sqs: GetQueueAttributes、sqs: SetQueueAttributes、sqs: GetQueueUrl、sqs: ReceiveMessage、sqs: DeleteMessage の SQS 権限が必要です。\*
    - **Scheduling Strategy (スケジュール戦略)**​  
        ポーリングをトリガーするスケジューラーを設定します。
5. **\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックして、アプリケーション内の ​**\[On Deleted Object\]**​ ソースのすべてのインスタンスで使用できるグローバル要素を設定します。
6. **\[General (一般)\]**​ タブで、コネクタの接続情報を指定します。
7. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
8. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
9. **\[OK\]**​ をクリックします。

## [](#add-connector-operation)フローにコネクタの操作を追加する

フローにコネクタの操作を追加するときは、そのコネクタで実行するアクションを指定しています。

Amazon S3 の操作を追加するには、次の手順に従います。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Amazon S3\]**​ を選択し、目的の操作を選択します。
2. その操作を Studio キャンバスの入力元の右にドラッグします。

## [](#configure-global-element)コネクタのグローバル要素を設定する

コネクタを設定する場合、アプリケーション内のそのコネクタのすべてのインスタンスで使用できるグローバル要素を設定します。 グローバル要素を設定するには、コネクタが対象の Amazon S3 システムにアクセスするために必要な認証ログイン情報を指定する必要があります。 Amazon S3 では、基本認証とロール認証がサポートされています。

Amazon S3 Connector のグローバル要素を設定する手順は、次のとおりです。

1. Studio キャンバスで操作を選択します。
2. 操作の設定画面で、​**\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックし、グローバル要素設定項目にアクセスします。
3. **\[General (一般)\]**​ タブの ​**\[Connection (接続)\]**​ で、設定する認証方式を選択します。
    
    - [Basic Authentication (基本認証)](#basic-authentication)
    - [Role Authentication (ロール認証)](#role-authentication)
    
    ANT スタイルのプロパティプレースホルダーを含む設定ファイルを参照するか (推奨)、グローバル設定プロパティに認証ログイン情報を入力できます。 プロパティプレースホルダーを使用する利点とその設定方法については、​[「Anypoint Connector 設定」](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview)​を参照してください。
4. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
5. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
6. **\[OK\]**​ をクリックします。
    
    **\[Test Connection (接続をテスト)\]**​ で接続を検証するには、アクション ​`s3:ListAllMyBuckets`​ に対する AWS IAM の権限が必要です。 この権限がない場合、テストは失敗します。 ただし、アクセス権のあるコネクタと操作は引き続き使用できます。
    
    Amazon S3 の操作へのアクセスは、ポリシーでさらに詳細に制御されます。 アクセス権がある操作を完了する前にログイン情報を検証できない場合もあります。 これは、バケット名やその他のパラメーターによって異なります。 たとえば、ログイン情報に制限されたポリシーが適用される場合、テスト接続に失敗する可能性があります。

### [](#basic-authentication)基本認証

1. **\[Global Element Properties (グローバル要素のプロパティ)\]**​ 画面の ​**\[General (一般)\]**​ タブで次の情報を入力し、基本認証を設定します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">ユーザーアクション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>名前</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>設定名を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection (接続)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>[Basic (基本)]</code>​ を選択します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Session Token (セッショントークン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>必要に応じて、Amazon Security Token Service (STS) が提供するセッショントークンを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Key (アクセスキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon が提供するアクセスキーを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Secret Key (シークレットキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon が提供するシークレットキーを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Region Endpoint (リージョンエンドポイント)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サービスのリージョンエンドポイントを選択します。</p>
</div></div></td>
</tr>
</tbody>
</table>
2. AWS 環境からログイン情報を取得するには、​**\[Advanced (詳細)\]**​ タブで \[Try Default AWS Credentials Provider Chain (デフォルトの AWS ログイン情報プロバイダーチェーンを試す)\] 項目を \[true\] に設定します。

次のスクリーンショットは、​**\[General (一般)\]**​ タブでの基本認証の設定例を示しています。

![基本認証を設定するには、\*\[Connection (接続)\]\* 項目で \`\[Basic (基本)\]\` を選択し、\*\[General (一般)\]\* タブの項目に入力します。](_images/amazon-s3-01.png)

Figure 1. 基本認証の項目

### [](#role-authentication)ロール認証

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ロール接続種別は、スタンドアロンまたは Runtime Fabric デプロイメントでのみサポートされます。CloudHub デプロイメントではロール接続種別はサポートされていません。</td></tr></tbody></table>

1. **\[Global Element Properties (グローバル要素のプロパティ)\]**​ 画面の ​**\[General (一般)\]**​ タブで次の情報を入力し、ロール認証を設定します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">ユーザーアクション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>名前</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>設定名を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection (接続)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>[Role (ロール)]</code>​ を選択します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Role ARN (ロール ARN)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クロスアカウントアクセスを取得することを前提とするロールを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access Key (アクセスキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon が提供するアクセスキーを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Secret Key (シークレットキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amazon が提供するシークレットキーを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Region Endpoint (リージョンエンドポイント)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サービスのリージョンエンドポイントを選択します。</p>
</div></div></td>
</tr>
</tbody>
</table>
2. AWS 環境からログイン情報を取得するには、​**\[Advanced (詳細)\]**​ タブで \[Try Default AWS Credentials Provider Chain (デフォルトの AWS ログイン情報プロバイダーチェーンを試す)\] 項目を \[true\] に設定します。

次のスクリーンショットは、​**\[General (一般)\]**​ タブでのロール認証の設定例を示しています。

![ロール認証を設定するには、\*\[Connection (接続)\]\* 項目で \[Role (ロール)\] を選択し、\*\[General (一般)\]\* タブの項目に入力します。](_images/amazon-s3-08.png)

Figure 2. ロール認証の項目

## [](#s3-互換ストレージの設定例)S3 互換ストレージの設定例

[MinIO プロジェクト](https://github.com/minio/)​は、Amazon S3 ストレージの一例です。 このストレージをローカルで設定する場合、S3 互換ストレージの URL を ​`http://127.0.0.1:9000`​ に設定します。

## [](#view-app-log)アプリケーションログの表示

問題を確認するため、アプリケーションログを次の方法で表示できます。

- アプリケーションを Anypoint Platform から実行している場合、出力は Anypoint Studio のコンソールウィンドウに表示される。
- コマンドラインから Mule を使用してアプリケーションを実行している場合、アプリケーションログは OS コンソールに表示される。

アプリケーションのログファイル (​`log4j2.xml`​) でログファイルパスがカスタマイズされていない場合、デフォルトの場所 ​`MULE_HOME/logs/<app-name>.log`​ でアプリケーションログを表示することもできます。

## [](#次のステップ)次のステップ

Studio を設定したら、​[「例」](https://docs.mulesoft.com/jp/amazon-s3-connector/5.8/amazon-s3-connector-examples)​トピックで詳細な設定アイデアを参照してください。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Anypoint Studio を使用したコネクタの設定](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)
- [Amazon S3 Connector リファレンス](https://docs.mulesoft.com/jp/amazon-s3-connector/5.8/amazon-s3-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)