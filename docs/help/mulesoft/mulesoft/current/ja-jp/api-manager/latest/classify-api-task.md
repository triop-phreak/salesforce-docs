---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9a09729fefdc0e09e5b20ed6a3869e390e728679f14632317dfd11dc949ba15a
title: 環境への API インスタンスの分類
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/classify-api-task.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/classify-api-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: aa886d2fc6d3b347bda161da690e17cb21c7be860a2a55aea5e64410e51ffbf9
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# 環境への API インスタンスの分類

API Manager 2.x にアップグレードすると、API は未分類の環境に配置されます。未分類の API を分類して管理するか、別の方法で API を管理する必要があります。

API Manager では、組織と環境のどちらのログイン情報でも API を追跡できますが、環境のログイン情報に関連付けられている権限の方が限定的であるため、環境のログイン情報を使用することをお勧めします。ログイン情報を変更したら、Mule Runtime を再起動する必要があります。再起動すると、ダウンタイムが生じる可能性があります。変更方法についての詳細は、以下の​[環境のログイン情報を使用した Mule サーバーの設定 (高度な分類: 省略可能)](#環境のログイン情報を使用した-mule-サーバーの設定-高度な分類-省略可能)​ を参照してください。この作業を行ったら、API Manager で推奨される環境に API を分類できます。

特定の環境のログイン情報を使用する場合、次の作業は実行できません。

- 別の環境からの API の追跡
- 別の組織からの API の追跡

これらのいずれかの方法で API を追跡する必要がある場合、組織のログイン情報を使用します。  
使用している Mule Runtime のバージョンに応じて、​[「Mule Runtime 4 の組織のログイン情報の設定」](https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-org-credentials-mule4)​または​[「Mule Runtime 3 の組織のログイン情報の設定」](https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-org-credentials-mule3)​に従います。

環境のログイン情報を使用して API を追跡する必要がある場合は、詳細セクションを参照してください。

## [](#api-manager-での-api-インスタンスの分類)API Manager での API インスタンスの分類

1. API Manager で環境コントロール (この例の表示ラベルは SANDBOX) をクリックします。
    
    ![環境 Sandbox が選択された 「API Manager」 の 「API Administration (API 管理)」。](/mulesoft/current/ja-jp/api-manager/latest/_images/environment3.png)
    
    API を分類する適切な環境がない場合、\[Access Management (アクセス管理)\] で環境を作成します。 詳細は、​[「新しい環境の作成方法」](https://docs.mulesoft.com/jp/access-management/environments#to-create-a-new-environment)​と​[「環境の概念の確認」](https://docs.mulesoft.com/jp/api-manager/latest/environments-concept)​を参照してください。
2. **\[Unclassified (未分類)\]**​ を選択します。
    
    ![環境が表示された 「Switch Environment (環境の切り替え)」 ダイアログ。](/mulesoft/current/ja-jp/api-manager/latest/_images/switch-environment.png)
3. **\[Switch (切り替え)\]**​ をクリックします。
    
    未分類の API のリストが表示されます。
    
    ![未分類の API のリストが表示された 「API Administration (API 管理)」 ダイアログ。](/mulesoft/current/ja-jp/api-manager/latest/_images/classify.png)
4. **\[Classify (分類)\]**​ をクリックします。
5. **\[Target Environment (対象環境)\]**​ で、使用可能な環境のリストから API の環境を選択します。たとえば、​**\[Test (テスト)\]**​ を選択します。
6. **\[Instance name (インスタンス名)\]**​ に、必要に応じて一意のインスタンス名を入力します。たとえば、​`abc-api-1`​ と入力します。
    
    環境では、API に複数のインスタンスを設定できます。そのため、一意に識別できるインスタンス名にする必要があります。
    
    ![「Target environments (対象環境)」 項目と 「Instance name (インスタンス名)」 項目に値の例が入力されている 「Classify (分類)」 ダイアログボックス。](/mulesoft/current/ja-jp/api-manager/latest/_images/classify-instance.png)

### [](#api-analytics-の影響)API Analytics の影響

API Manager の Crowd の前のバージョンでは、すべてのダッシュボードが組織で共有されていました。Crowd では、各ダッシュボードが特定の環境にリンクします。

すべての API を分類すると、移行前の API のカスタムレポートは機能しなくなります。

### [](#環境のログイン情報を使用した-mule-サーバーの設定-高度な分類-省略可能)環境のログイン情報を使用した Mule サーバーの設定 (高度な分類: 省略可能)

この設定を使用して、環境のログイン情報を使用する API を追跡できます。この設定では、サーバーを再起動する必要があります。

後続のセクションは、移行前のプロキシのデプロイ方法に応じて API を分類するのに役立ちます。

### [](#api-manager-を介してデプロイされたプロキシを使用して-api-インスタンスを管理する)API Manager を介してデプロイされたプロキシを使用して API インスタンスを管理する

API が Runtime Manager でデプロイされている場合:

1. \[API Administration (API 管理)\] で、API インスタンスの ​**API 名**​をクリックします。
2. **\[Runtime & Endpoint Configuration (ランタイムとエンドポイント設定)\] > \[Save & Deploy (保存してデプロイ)\]**​ をクリックします。
3. **\[Runtime version (ランタイムバージョン)\]**​ を選択します。
4. **\[Save & Apply (保存して適用)\]**​ をクリックします。

API がオンプレミスのスタンドアロンランタイムでデプロイされている場合:

1. \[API Administration (API 管理)\] で、API インスタンスの ​**API 名**​をクリックします。
2. **\[Runtime & Endpoint Configuration (ランタイムとエンドポイント設定)\] > \[Save & Deploy (保存してデプロイ)\]**​ をクリックします。
3. Mule エージェント 1.9 以降のランタイムバージョンを指定します。
4. **\[Save & Apply (保存して適用)\]**​ をクリックします。

既存のサーバーを更新する手順は、次のとおりです。

1. SSH を使用して、スタンドアロンランタイムサーバーにアクセスします。
2. ランタイムエージェント 1.9 以降をダウンロードします。
3. API ゲートウェイランタイムエージェントを更新します。
4. ゲートウェイを再起動します。

### [](#runtime-manager-を介してデプロイされた基本エンドポイントまたはプロキシを使用して-api-インスタンスを管理する)Runtime Manager を介してデプロイされた基本エンドポイントまたはプロキシを使用して API インスタンスを管理する

API が Runtime Manager でデプロイされている場合:

1. Access Manager に移動します。
2. \[Environments (環境)\] をクリックします。
3. 使用する環境名をクリックします。
4. クライアント ID とクライアントシークレットをコピーします。

Runtime Manager でアプリケーションを更新する手順は、次のとおりです。

1. Runtime Manager でプロキシアプリケーションに移動します。
2. \[Settings (設定)\] をクリックします。
3. \[Properties (プロパティ)\] をクリックします。
4. 次のプロパティの値を環境の値に変更します。
    
    - Anypoint.platform.client\_id
    - Anypoint.platform.client\_secret
5. \[Apply changes (変更を適用)\] をクリックします。

スタンドアロン Mule Runtime でデプロイされたアプリケーションを更新する手順は、次のとおりです。

1. SSH を使用して、アプリケーションがデプロイされているスタンドアロンランタイムサーバーにアクセスします。
2. ランタイムエージェント 1.9.x をダウンロードします。
3. ランタイムエージェントを更新します。
4. Mule Runtime を再起動します。

### [](#その他のデプロイメント)その他のデプロイメント

このセクションでは、Runtime Manager でエージェントを更新またはサーバーを登録せずに API 環境を使用できるように Mule Runtime を準備するために必要な手動の手順について説明します。

環境のクライアント ID とクライアントシークレットの取得

1. Access Manager に移動します。
2. \[Environments (環境)\] をクリックします。
3. 使用する環境名をクリックします。
4. クライアント ID とクライアントシークレットをコピーします。

Runtime Manager でのアプリケーションの更新

1. Runtime Manager でプロキシアプリケーションに移動します。
2. \[Settings (設定)\] をクリックします。
3. \[Properties (プロパティ)\] をクリックします。
4. 次のプロパティの値を環境の値に変更します。
    
    - anypoint.platform.client\_id
    - anypoint.platform.client\_secret

スタンドアロンランタイムの更新

1. SSH を使用して、更新するランタイムサーバーにアクセスします。
2. `<mule_home>/<conf>/wrapper.conf`​ ファイルを編集します。
3. 次のプロパティの値を環境の値に変更します。
    
    - anypoint.platform.client\_id
    - anypoint.platform.client\_secret
4. Mule Runtime を再起動します。

## [](#関連情報)関連情報

- [サーバーのシャットダウン、再起動、削除方法 (ハイブリッド)](https://docs.mulesoft.com/jp/runtime-manager/servers-actions)