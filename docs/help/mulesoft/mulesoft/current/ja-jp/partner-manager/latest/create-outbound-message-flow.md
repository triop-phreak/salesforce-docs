---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 57df1b2d41688c75b776f9cdf7cea8a1551811aab7d094557dc8a7438a99471e
title: アウトバウンドメッセージフローの作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/create-outbound-message-flow.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/create-outbound-message-flow
source_site: docs.mulesoft.com
content_type: documentation
content_hash: acb2bbdda76d9f96e44795905383336e8ddd085393e05fd2e538a6171fbc57cc
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# アウトバウンドメッセージフローの作成

バックエンドシステムからアプリケーションメッセージを受け取り、これらのメッセージを検証してパートナーが想定する形式に変換してから、取引パートナーに直接またはサードパーティ接続経由で送信するアウトバウンドメッセージフローを作成します。

最初のメッセージフローを作成する前に、​[ペイロードストレージ API](https://docs.mulesoft.com/jp/partner-manager/latest/setup-payload-storage-API)​ を設定します。

アウトバウンドメッセージフローを作成する手順は、次のとおりです。

1. Anypoint Partner Manager のサイドバーから ​**\[Message Flows (メッセージフロー)\]**​ を選択します。
2. **\[New message flow (新規メッセージフロー)\] > \[Send to partner (パートナーに送信)\]**​ をクリックします。
3. 既存のパートナーを選択するか、​**\[New (新規)\]**​ を選択し、​[「パートナーの作成」](https://docs.mulesoft.com/jp/partner-manager/latest/create-partner)​の説明に従って新しいパートナーを作成します。
4. 受信エンドポイントを設定します。
5. 送信元メッセージ種別を設定します。
6. パートナーとホストのリファレンス ID を設定します。
7. 変換マップをインポートします。
8. 送信先メッセージ種別を設定します。
9. 送信先エンドポイントを設定します。
10. メッセージフローが完成したことを検証します。

## [](#source-at-host-endpoint)受信エンドポイントを設定する

アウトバウンドメッセージフローの受信エンドポイント (\[Source at Host (ホストの送信元)\] エンドポイント) は、バックエンドアプリケーションからアプリケーションメッセージを受信します。Partner Manager は、受信エンドポイントで FTP、HTTP、HTTPS、SFTP 形式をサポートしています。

受信エンドポイントを設定する手順は、次のとおりです。

1. メッセージフローで、​**\[Source at <host-name> (<ホスト名> の送信元)\]**​ セクションを展開し、​**\[Select (選択)\]**​ をクリックします。
2. **\[Select an endpoint: Source at <host-name> (エンドポイントを選択: <ホスト名> の送信元)\]**​ ウィンドウで、次のいずれかの操作を実行します。
    
    - 既存の \[Source at Host (ホストの送信元)\] エンドポイントを選択して ​**\[Select (選択)\]**​ をクリックする。
    - **\[New (新規)\]**​ をクリックし、​[「エンドポイントの作成」](https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint)​の説明に従って新しい \[Source at Host (ホストの送信元)\] エンドポイントを作成する。

## [](#source-message-type)送信元メッセージ種別を設定する

アウトバウンドメッセージフローの送信元メッセージ種別 (\[Source at Host (ホストの送信元)\] メッセージ種別) は、Partner Manager がバックエンドアプリケーションから受信するメッセージの構造を定義します。Partner Manager は、これらのメッセージを設定済みの \[Send to partners (パートナーに送信)\] メッセージ種別に変換して、パートナーに直接またはサードパーティ接続経由で送信します。

Partner Manager は、アウトバウンドメッセージフローの送信元メッセージ種別に CSV、JSON、XML 形式をサポートしています。

送信元メッセージ種別を作成する手順は、次のとおりです。

1. メッセージフローで、​**\[Source message type (送信元メッセージ種別)\]**​ セクションを展開し、​**\[Select (選択)\]**​ をクリックします。
2. **\[Source message type (送信元メッセージ種別)\]**​ ウィンドウで、次のいずれかの操作を実行します。
    
    - 既存の \[Source at Host (ホストの送信元)\] メッセージ種別を選択して ​**\[Select (選択)\]**​ をクリックする。
    - **\[New (新規)\]**​ をクリックし、​[「メッセージ種別の作成と設定」](https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-create-message-type)​の説明に従って新しい \[Source at Host (ホストの送信元)\] メッセージ種別を作成する。

## [](#reference-ids)パートナーとホストのリファレンス ID の設定

Partner Manager は、パートナーリファレンス ID とホストリファレンス ID を使用して、アウトバウンドメッセージのルーティングに適したメッセージフローを特定します。このルーティングプロセスのしくみについては、​[「送信者および受信者識別子」](https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-identifiers)​および​[「アウトバウンドメッセージのルーティング」](https://docs.mulesoft.com/jp/partner-manager/latest/outbound-message-routing)​を参照してください。

パートナーリファレンス ID を設定するには、​**\[All available identifiers (使用可能なすべての識別子)\]**​ を選択するか、特定のパートナー識別子を選択します。

ホストリファレンス ID を設定するには、​**\[Ignore (無視)\]**​ を選択するか、バックエンドシステムからの送信元 JSON または XML メッセージのデータ要素に表示されている、組織の内部リファレンス ID (ビジネスユニット名など) を選択します。

## [](#translation-map)変換マップをインポートする

アウトバウンドメッセージフローの変換マップは、アウトバウンドメッセージを組織のエンタープライズアプリケーションの形式からパートナーが想定する形式に変換します。DataWeave を使用して変換マップを作成します。詳細は、​[「変換マップ」](https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-maps)​を参照してください。

変換マップをインポートする手順は、次のとおりです。

1. メッセージフローで ​**\[Map (マップ)\]**​ セクションを展開します。
2. **\[Import (インポート)\] > \[Choose file (ファイルを選択)\]**​ をクリックします。
3. 使用する DataWeave マップに移動して、​**\[Open (開く)\]**​ をクリックします。
4. **\[Upload mapping (マッピングをアップロード)\]**​ をクリックします。

アウトバウンドメッセージフロー用として開発している変換マップ内でソースメッセージ属性にアクセスでき、その属性をメッセージペイロードで使用できます。アクセスできる属性は、ソースエンドポイントのプロトコルによって異なります。詳細は、​[「ソースメッセージ属性へのアクセス」](https://docs.mulesoft.com/jp/partner-manager/latest/access-source-message-attributes)​を参照してください。

## [](#send-to-partner-message-type)送信先メッセージ種別を設定する

アウトバウンドメッセージフローの送信先メッセージ種別 (\[Send to Partners (パートナーに送信)\] メッセージ種別) は、Partner Manager がパートナーに直接またはサードパーティ接続経由で送信するメッセージの構造を定義します。Partner Manager は、送信先メッセージ種別で CSV、EDIFACT、JSON、X12、XML 形式をサポートしています。

EDIFACT および X12 メッセージ種別については、送信先メッセージ種別を設定するときに、次の作業も行います。

- 肯定応答の設定 (省略可能)
- カスタム EDIFACT 設定の作成 (省略可能)
- アウトバウンドメッセージのルーティングに使用する EDIFACT 識別子の選択

送信先メッセージ種別を設定する手順は、次のとおりです。

1. **\[Message Type (メッセージ種別)\]**​ セクションを展開して ​**\[Select (選択)\]**​ をクリックします。
2. **\[Select message type (メッセージ種別の選択)\]**​ ウィンドウで、次のいずれかの操作を実行します。
    
    - 既存の \[Send to Partners (パートナーに送信)\] メッセージ種別を選択して ​**\[Select (選択)\]**​ をクリックする。
    - **\[New (新規)\]**​ をクリックし、​[「メッセージ種別の作成」](https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-create-message-type)​の説明に従って新しい \[Send to Partners (パートナーに送信)\] メッセージ種別を作成する。
3. **\[Save (保存)\]**​ をクリックします。
    
    メッセージ種別と検証設定がメッセージフローに追加されます。
4. 必要に応じて、アウトバウンドメッセージの肯定応答設定を定義します。
5. 必要に応じて、カスタム検証設定の区切り文字と文字エンコードをアウトバウンドメッセージフローに適用します。
6. **\[<protocol> Identifiers (<プロトコル> 識別子)\]**​ セクションで、X12 ISA セグメントと GS セグメント、または EDIFACT UNB セグメントで使用する送信者識別子と受信者識別子を選択します。
    
    この 2 つの識別子は、ホストプロファイルとパートナープロファイルで設定されます。

### [](#肯定応答設定を定義する)肯定応答設定を定義する

メッセージフローを使用するアウトバウンドメッセージの肯定応答設定を定義する手順は、次のとおりです。

1. **\[Acknowledgement (肯定応答)\]**​ セクションで ​**\[Expect functional acknowledgement (機能肯定応答を想定)\]**​ (X12) または ​**\[Expect CONTRL functional acknowledgement (CONTRL 機能肯定応答を想定)\]**​ (EDIFACT) を選択します。
2. 次のいずれかの操作を実行します。
    
    - パートナーの肯定応答トランザクションを受信する既存のエンドポイントを選択する。
    - **\[New (新規)\]**​ をクリックし、​[「エンドポイントの作成」](https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint)​の説明に従って新しいエンドポイントを作成する。
3. **\[Mark overdue after (期限切れとしてマークする時間)\]**​ 項目で、デフォルト値の ​**\[24 Hours (24 時間)\]**​ を受け入れるか、パートナーとの間で交わされている SLA に基づいて、アウトバウンドトランザクションを肯定応答の期限切れとマークするタイミングを設定します。

### [](#必要に応じてカスタム検証設定を-edifact-および-x12-エンドポイントに適用します)必要に応じて、カスタム検証設定を EDIFACT および X12 エンドポイントに適用します。

デフォルトで、Partner Manager はメッセージの検証、区切り文字、文字エンコードに、パートナーまたはサードパーティ接続に指定されている EDIFACT または X12 送信設定を使用します。

カスタム検証設定と区切り文字をアウトバウンドメッセージフローに適用するには、次の手順を実行します。

1. **\[EDIFACT Settings (EDIFACT 設定)\]**​ セクションで、​**\[Custom X12 settings (カスタム X12 設定)\]**​ または ​**\[Custom EDIFACT settings (カスタム EDIFACT 設定)\]**​ を選択し、カスタム設定値を指定します。
2. **\[<protocol> Identifiers (<プロトコル> 識別子)\]**​ セクションで、X12 ISA セグメントと GS セグメント、または EDIFACT UNB セグメントで使用する送信者識別子と受信者識別子を選択します。
    
    この 2 つの識別子は、ホストプロファイルとパートナープロファイルで設定されます。

## [](#send-to-partner-endpoint)送信先エンドポイントを設定する

送信先エンドポイント (\[Send to Partners (パートナーに送信)\] エンドポイント) は、変換済みのメッセージがパートナーに直接またはサードパーティ接続経由で送信される送信先エンドポイントです。サードパーティ接続を使用するパートナーには、サードパーティが所有する \[Send to Partners (パートナーに送信)\] エンドポイントを使用します。

Partner Manager は、\[Send to Partners (パートナーに送信)\] エンドポイントで EDIFACT および X12 プロトコルをサポートしています。

送信先エンドポイントを設定する手順は、次のとおりです。

1. メッセージフローで、​**\[Send to <partner> (<パートナー> に送信)\]**​ セクションを展開し、​**\[Select (選択)\]**​ をクリックします。
2. 次のいずれかの操作を実行します。
    
    - 既存の \[Send to Partners (パートナーに送信)\] エンドポイントを選択して ​**\[Select (選択)\]**​ をクリックする。
        
        ホスト、メッセージフローの設定対象であるパートナー、サードパーティ接続のいずれかが所有する設定済みの \[Send to Partners (パートナーに送信)\] エンドポイントを選択できます。
    - **\[New (新規)\]**​ をクリックし、​[「エンドポイントの作成」](https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint)​の説明に従って新しい \[Send to Partners (パートナーに送信)\] エンドポイントを作成する。

プロトコルに AS2 を選択したが、パートナープロファイルまたはサードパーティプロファイルに関連付けられている証明書がない場合は、エンドポイントを所有するパートナーまたはサードパーティ接続の証明書をインポートします。

## [](#メッセージフローが完成したことを検証する)メッセージフローが完成したことを検証する

Partner Manager は、メッセージフローの設定要素が完成すると同時に動的に検証し、検証済みの要素の横に緑のチェックマークを表示します。設定を検証したら、メッセージフローをデプロイする準備は完了です。

## [](#関連情報)関連情報

- [アウトバウンドメッセージフロー](https://docs.mulesoft.com/jp/partner-manager/latest/outbound-message-flows)
- [アウトバウンドメッセージのルーティング](https://docs.mulesoft.com/jp/partner-manager/latest/outbound-message-routing)
- [メッセージフローのデプロイとテスト](https://docs.mulesoft.com/jp/partner-manager/latest/deploy-message-flows)
- [メッセージフロー設定の変更](https://docs.mulesoft.com/jp/partner-manager/latest/manage-message-flows)