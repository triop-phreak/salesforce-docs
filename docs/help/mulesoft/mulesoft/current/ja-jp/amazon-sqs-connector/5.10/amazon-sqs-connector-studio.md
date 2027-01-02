---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ff537996f4b2c884eacb35f3155b5207baaee283bccf36dc0bd59d7dc9701976
title: Amazon SQS Connector 5.10 Studio 設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-sqs-connector/5.10/amazon-sqs-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/amazon-sqs-connector/5.10/amazon-sqs-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3576c00c62a3e21600404bc3931086208b3e5a10f0e8ccc4f15901e71cb95d0d
description: MuleSoft Documentation Site
products:
  - Amazon SQS Connector
release: "5.10"
latest: false
---
# Amazon SQS Connector 5.10 Studio 設定

Anypoint Studio (Studio) エディターは、Mule アプリケーション、プロパティ、および設定ファイルの設計と更新に役立ちます。

Studio でコネクタを追加および設定する手順は、次のとおりです。

1. [Mule プロジェクトを作成します](#create-mule-project)​。
2. [コネクタを Mule プロジェクトに追加します](#add-connector-to-project)​。
3. [コネクタのフローのソースを設定します](#configure-input-source)​。
4. [コネクタのグローバル要素を設定します](#configure-global-element)​。

[「アプリケーションログの表示」](#view-app-log)​で説明されているように、コネクタを実行するときに、アプリケーションログを表示して問題を確認できます。

Studio で初めてコネクタを設定する場合は、​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)​を参照してください。このトピックを読んだ後に、コネクタ項目に関する追加情報が必要な場合は、​[「Amazon SQS Connector リファレンス」](https://docs.mulesoft.com/jp/amazon-sqs-connector/5.10/amazon-sqs-connector-reference#node-behavior)​を参照してください。

## [](#create-mule-project)Mule プロジェクトを作成する

Studio で、コネクタを追加および設定する新しい Mule プロジェクトを作成します。

1. Studio で、​**\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\]**​ を選択します。
2. Mule プロジェクトの名前を入力して、​**\[Finish (完了)\]**​ をクリックします。

## [](#add-connector-to-project)コネクタを Mule プロジェクトに追加する

Amazon SQS Connector を Mule プロジェクトに追加して、XML コードにコネクタの名前空間およびスキーマの場所を自動的に入力し、プロジェクトの ​`pom.xml`​ ファイルに必須の連動関係を追加します。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
2. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「​`amazon sqs`​」と入力します。
3. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[Amazon SQS\]**​ をクリックします。
4. **\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。

Studio でコネクタを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#configure-input-source)ソースの設定

ソースは、指定された条件が満たされたときにフローを開始します。次の入力元のいずれかを設定して、Amazon SQS Connector で使用できます。

- **Receive messages**​  
    指定されたキューから 1 つ以上のメッセージを取得する
- **\[HTTP\] > \[Listener\]**​  
    設定されたホストとポートで要求を受信するたびにフローを開始する
- **Scheduler**​  
    時間ベースの条件が満たされたときにフローを開始する

たとえば、​**Receive messages**​ ソース操作を設定する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Amazon SQS\] > \[Receive messages\]**​ を選択します。
2. **\[Receive Messages\]**​ を Studio キャンバスにドラッグします。
3. **\[Receive messages\]**​ 設定画面で、必要に応じて ​**\[Display Name (表示名)\]**​ 項目の値を変更します。
4. 次の項目の値を指定します。
    
    - **Visibility Timeout (表示タイムアウト)**​  
        他のコンシューマーがキュー内の同じメッセージを受信および処理することを防止する期間。
    - **Visibility Timeout unit (表示タイムアウト単位)**​  
        表示タイムアウトの時間単位:
        
        - NANOSECONDS (ナノ秒)
        - MICROSECONDS (マイクロ秒)
        - MILLISECONDS (ミリ秒)
        - SECONDS (秒)
        - MINUTES (分)
        - HOURS (時間)
        - DAYS (日)
    - **Preserve Messages (メッセージを保持)**​  
        メッセージを読み取った直後にキューから削除する代わりに、メッセージを読み取った後に保持します。
    - **Number Of Messages (メッセージ数)**​  
        取得するメッセージ数
    - **Queue Url (キュー URL)**​  
        メッセージを受信するキューの URL。
5. クラスターモードで ​**Receive messages**​ ソースを使用しており、プライマリノードのみでメッセージを受信する場合は、​**\[Receive messages\] > \[Advanced (詳細)\]**​ タブの ​**\[Primary node only (プライマリノードのみ)\]**​ チェックボックスをオンにします。
    
    ![「Primary node only (プライマリノードのみ)」 オプションが選択されたメッセージ設定の 「Advanced (詳細)」 タブ](/mulesoft/current/ja-jp/amazon-sqs-connector/5.10/_images/amazon-sqs-primary-node-only.png)
    
    詳細は、​[「クラスターモードでのメッセージの受信」](https://docs.mulesoft.com/jp/amazon-sqs-connector/5.10/amazon-sqs-connector-config-topics#node-behavior)​を参照してください。

## [](#configure-global-element)コネクタのグローバル要素を設定する

コネクタを設定する場合、アプリケーション内のそのコネクタのすべてのインスタンスで使用できるグローバル要素を設定することをお勧めします。グローバル要素の設定では、コネクタが対象の Amazon SQS システムにアクセスするために使用する認証ログイン情報を提供する必要があります。Amazon SQS では、接続の基本認証方法とロール認証方法がサポートされています。

ログイン情報をグローバル設定プロパティに入力するか、それらの値を含むプロジェクトファイルの ​`src`​ フォルダー内にあるファイルの設定を参照することができます。メンテナンスの簡略化とプロジェクトの再利用性の向上のために、設定ファイルを使用します。

1. コネクタの操作を Studio キャンバスにドラッグします。
2. コネクタのグローバル要素を作成するには、キャンバスの下部にある ​**\[Global Elements (グローバル要素)\]**​ タブをクリックし、​**\[Create (作成)\]**​ をクリックします。
3. **\[Choose Global Type (グローバル種別の選択)\]**​ ウィンドウで、​**\[Connector Configuration (コネクタ設定)\]**​ を展開し、​**\[Amazon SQS Configuration (Amazon SQS 設定)\]**​ を選択します。
    
    ![コネクタのグローバル要素の選択](/mulesoft/current/ja-jp/amazon-sqs-connector/5.10/_images/amazon-sqs-studio-select-global.png)
4. **\[OK\]**​ をクリックします。
5. グローバル要素のプロパティを指定します。
    
    ![グローバル要素の設定](/mulesoft/current/ja-jp/amazon-sqs-connector/5.10/_images/amazon-sqs-studio-global-config-new.png)
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">設定の参照に使用される名前。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Session Token (セッショントークン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一時的なセキュリティログイン情報を検証するために使用するセッショントークン。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Access Key (アクセスキー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アカウントを所有するユーザーを一意に識別する英数字のテキスト文字列</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Secret Key (シークレットキー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パスワードの役割を果たすキー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Try AWS Credentials Provider Chain (AWS ログイン情報プロバイダーチェーンを試す)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一時的なログイン情報を使用するかどうかを制御するドロップダウンメニュー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Region Endpoint (リージョンエンドポイント)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求を処理するリージョンエンドポイント。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SQS Endpoint (SQS エンドポイント)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon VPC サポート用の SQS エンドポイント。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Default Global URL (デフォルトのグローバル URL)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクションを実行する Amazon SQS キューの URL。</p></td>
</tr>
</tbody>
</table>
    
    グローバル要素の ​**\[Default Global Queue URL (デフォルトのグローバルキュー URL)\]**​ 項目でキュー URL が指定されている場合、コネクタは自動的にキューを作成し、このキューの URL を指定された値に設定します。グローバル要素を参照するすべての Amazon SQS メッセージプロセッサーは、このキュー URL を使用してを操作を実行します。
    
    フローの特定のメッセージプロセッサーで別のキュー URL を参照するには、メッセージプロセッサーの ​`Queue URL`​ 属性を使用して操作を実行します。
6. **\[Proxy (プロキシ)\]**​ タブをデフォルトのエントリのままにします。
7. **\[Test Connection (接続をテスト)\]**​ をクリックして、グローバル設定のパラメーターが正しいことと、Mule から Amazon SQS のインスタンスに正常に接続できることを確認します。  
    接続をテストするには、設定の ​**\[Test Queue Arn (キュー ARN をテスト)\]**​ 項目に値を指定する必要があります。値が指定されていない場合、テスト接続は実行されず、操作が呼び出されるとコンソールに警告が表示されます。
8. **\[OK\]**​ をクリックします。

## [](#view-app-log)アプリケーションログの表示

問題を確認するため、アプリケーションログを次の方法で表示できます。

- アプリケーションを Anypoint Platform から実行している場合、出力は Anypoint Studio のコンソールウィンドウに表示される。
- コマンドラインから Mule を使用してアプリケーションを実行している場合、アプリケーションログは OS コンソールに表示される。

アプリケーションのログファイル (​`log4j2.xml`​) でログファイルパスがカスタマイズされていない場合、デフォルトの場所 ​`MULE_HOME/logs/<app-name>.log`​ でアプリケーションログを表示することもできます。

## [](#次のステップ)次のステップ

Studio でこのコネクタを設定したら、​[「追加設定情報」](https://docs.mulesoft.com/jp/amazon-sqs-connector/5.10/amazon-sqs-connector-config-topics)​で詳細な設定手順を参照してください。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)