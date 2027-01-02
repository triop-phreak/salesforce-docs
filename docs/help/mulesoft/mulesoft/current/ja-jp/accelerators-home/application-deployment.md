---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c2c8b571d7326696ff831e79c18c72a8b235c4af1f098d4a3d82b4136cdef479
title: アプリケーションデプロイメント
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/accelerators-home/application-deployment.md
canonical_url: https://docs.mulesoft.com/jp/accelerators-home/application-deployment
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9b88a9d2465a782144329e732c728c0b3fa295a8f03d2fefd7509108dc535386
description: MuleSoft Documentation Site
products:
  - アクセラレーター
latest: true
---
# アプリケーションデプロイメント

Exchange の各アクセラレーター実装テンプレートには、API を構築して CloudHub にデプロイするための Bash スクリプトと Windows スクリプトが含まれています。これらのスクリプトは、リポジトリ、グローバル設定、デプロイメントプロファイル、および Maven ​`settings.xml`​ ファイルで設定された関連プロパティに連動します。

多くのテンプレートは、実行/デバッグプロファイルをカスタマイズすることなく、Anypoint Studio から実行することもできます。ただし、一部のテンプレートはパスワードやシークレットキーなどの機密情報を保護するために、非表示のデプロイメントプロパティを利用します。設定プロファイルを更新して VM 引数として追加することで、これらのプロパティをランタイムに提供する必要があります。

## [](#anypoint-studio-からのアプリケーションの実行)Anypoint Studio からのアプリケーションの実行

次の手順は、Studio からアプリケーションを実行するためのものですが、デバッグにも適用されます。

1. `src/main/resources/config/config-local.yaml`​ ファイルを更新し、そのアプリケーションにリストされている必須プロパティの上書きに適切な値を指定します。
2. プロジェクトを右クリックし、​**\[Run As (別のユーザーとして実行)\] → \[Mule Application (configure) (Mule アプリケーション (設定))\]**​ を選択します。
3. 非表示のデプロイメントプロパティ (Anypoint MQ ログイン情報など) が必要な場合は、次の例に示すように、​**\[Arguments (引数)\]**​ タブを選択してプロパティ定義を ​**\[VM arguments (VM 引数)\]**​ セクションに追加します。
    
     -M-Danypoint-mq.client-id=<client id> -M-Danypoint-mq.client-secret=<client secret>
    
    - **\[Run (実行)\]**​ をクリックしてアプリケーションを起動します。

アプリケーションをデバッグするには、代わりに 2 番目のステップで ​**\[Debug As (別のユーザーとしてデバッグ)\] → \[Mule Application (configure) (Mule アプリケーション (設定))\]**​ を選択します。

## [](#cloudhub-のデプロイメント手順)CloudHub のデプロイメント手順

次の手順は、CloudHub デプロイメントにのみ適用されます。

1. 上述のように、​`config-dev.yaml`​ プロパティを更新します。代わりに、それらを ​`settings.xml`​ ファイルに追加することもできます。
2. 次のいずれかのスクリプトを使用して、アプリケーションを CloudHub にデプロイします。
    
    - `packageDeploy.sh`​ (Mac/Linux) または ​`packageDeploy.cmd`​ (Windows) - アプリケーションをクリーンアップ、構築、およびデプロイする
    - `deployOnly.sh`​ (Mac/Linux) または ​`deployOnly.cmd`​ (Windows) - 以前に構築されたアプリケーションをデプロイする
3. Anypoint で Runtime Manager コンソールを起動し、アプリケーションの適切な起動を監視します。

Maven プロファイルを使用した CloudHub デプロイメントの設定についての詳細な手順は、以下を参照してください。

### [](#デプロイメントプロファイルの設定)デプロイメントプロファイルの設定

「Accelerator Common Resources - Source (アクセラレーター共通リソースプロジェクト - ソース)」アセットによって提供されるデフォルトの ​`settings-accelerators.xml`​ ファイルは、​`CloudHub-DEV`​ と呼ばれる 1 つのデプロイメントプロファイルを定義します。設定できる主要なプロパティについて、次の表で説明します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">プロパティ名</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">cloudhub.mavenServerId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">対象 Anypoint インスタンスのログイン情報を提供する Maven サーバーエントリ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">cloudhub.region</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">対象デプロイメントリージョン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">cloudhub.businessGroupId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">対象ビジネスグループの ID (名前ではない)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">cloudhub.environment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">対象デプロイメント環境の正確な名前 (大文字と小文字を区別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">cloudhub.applicationName</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">app/env プロパティからデプロイされたアプリケーション名を作成</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">cloudhub.muleVersion</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">対象 Mule Runtime バージョン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">cloudhub.applyLatestPatch</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">デプロイメント時に最新のパッチを自動的に適用するには true に設定</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">cloudhub.workerType</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ワーカーサイズ (vCore に変換)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">cloudhub.workers</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ワーカーの数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">cloudhub.objectStoreV2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ObjectStore V2 を使用するには true に設定</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">cloudhub.persistentQueues</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">永続的なキューを使用するには true に設定</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">cloudhub.skipDeploymentVerification</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションが完全にデプロイされるまで待機してから続行するには、false に設定</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">cloudhub.deploymentTimeout</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションのデプロイメントが完了するまでの待機時間 (ミリ秒)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">mule.environment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用する設定プロパティファイルを指定</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">mule.encryptionKey</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セキュアプロパティが使用される場合、暗号化キーは必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">anypoint.platform.clientId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">対象環境またはビジネスグループのクライアント ID</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">anypoint.platform.clientSecret</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">対象環境またはビジネスグループのクライアントシークレット</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">anypoint.platform.enableMonitoring</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">監視と視覚化を有効にするには true に設定</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">前述のテンプレートは汎用です。多くのアクセラレーターには、共通リソースプロジェクトの独自のバージョンがあり、そのアクセラレーター専用の類似したテンプレートが含まれています。</td></tr></tbody></table>

### [](#アプリケーションの命名)アプリケーションの命名

`cloudhub.applicationName`​ プロパティのデフォルト設定では、次のセグメントに基づいてアプリケーション名が作成されます。

- グローバルプレフィックス (デフォルトは ​`org-`​)
- Maven アーティファクト ID (プロジェクト pom.xml から)
- API コンプライアンスバージョン (プロジェクト pom.xml から)
- 対象環境名 (プロファイル用にハードコード)

デフォルト設定を使用してデプロイされたアプリケーション名の一例は、​`org-notifications-prc-api-v1-dev`​ です。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">CloudHub アプリケーション名は​<em>グローバル</em>​に一意である必要があります。そのため、​<code>global-settings</code>​ プロファイルで定義されている ​<code>global.cloudhub.appPrefix</code>​ プロパティを組織に固有の 2 ～ 4 文字の略語に設定することを強くお勧めします。4 文字を超えると、CloudHub 1.0 ランタイムを使用するときにデプロイメントが失敗する可能性があります (下記参照)。</td></tr></tbody></table>

### [](#maven-プロファイルを使用したアプリケーションのデプロイ)Maven プロファイルを使用したアプリケーションのデプロイ

環境プロファイルのプロパティに適切な値を定義したら、Maven コマンドラインでプロファイル名を指定するだけで、個々のアプリケーションをその環境にデプロイできます。たとえば、コマンド ​`mvn clean deploy -DskipTests -PCloudHub-DEV`​ は、​`CloudHub-DEV`​ プロファイルの設定を使用してアプリケーションを構築およびデプロイします。

## [](#トラブルシューティング)トラブルシューティング

次のセクションでは、一般的なデプロイメントの問題の解決策を紹介します。

### [](#anypoint-studio-にインポートされたプロジェクトのデプロイエラー)Anypoint Studio にインポートされたプロジェクトのデプロイエラー

アクセラレータープロジェクトを Anypoint Studio にインポートすることを選択した場合は、Studio によってアプリケーションの ​`pom.xml`​ ファイルが自動的に変更される可能性があり、デプロイメントに影響する可能性があります。特に、プロジェクトをインポートするときは、\[Upgrade your workspace (ワークスペースをアップグレード)\] というプロンプトを必ずキャンセルしてください。問題が発生した場合は、​`pom.xml`​ ファイルで ​`mule-maven-plugin`​ の設定が次のようになっていることを確認します。

<plugin>
    <groupId>org.mule.tools.maven</groupId>
    <artifactId>mule-maven-plugin</artifactId>
    <extensions>true</extensions>
    <configuration>
        <cloudHubDeployment>
        ...
        </cloudHubDeployment>
        <classifier>${mule.app.classifier}</classifier>
    </configuration>
</plugin>

`<version>`​ 要素が含まれていないこと、および ​`<classifier>`​ 要素に上記のプロパティ参照が含まれていることを確認します。

### [](#未承認のときのエラー)未承認のときのエラー

`unauthorized`​ エラーによりデプロイメントが失敗した場合、完全なアプリケーション名が CloudHub デプロイメント名の 42 文字の制限を超えている可能性があります。プレフィックス、プロジェクト pom.xml の ​`artifactId`​ 値、またはデプロイメント名パターンを調整して、完全なアプリケーション名の長さが 42 文字を超えないようにします。

## [](#関連情報)関連情報

- [はじめに](https://docs.mulesoft.com/jp/accelerators-home/getting-started)
- [環境の構築](https://docs.mulesoft.com/jp/accelerators-home/build-environment)
- [アプリケーションテスト](https://docs.mulesoft.com/jp/accelerators-home/application-testing)
- [その他のカスタマイズ](https://docs.mulesoft.com/jp/accelerators-home/additional-customizations)
- [MuleSoft Accelerator](https://docs.mulesoft.com/jp/accelerators-home/)