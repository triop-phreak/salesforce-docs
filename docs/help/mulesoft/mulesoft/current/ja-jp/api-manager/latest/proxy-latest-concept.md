---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5a86bd3d420176ce536891286b0ed73a7da03bef80a27daf884a0d4ada9c84e7
title: API プロキシのデプロイ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/proxy-latest-concept.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/proxy-latest-concept
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 943836818e63aee67673f17ada2cf88ec014c66346209f392600c505d737b115
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# API プロキシのデプロイ

API プロキシを CloudHub、Runtime Fabric、またはハイブリッドクラウド環境にデプロイできます。プロキシアプリケーションに割り当てられるリソースは、使用しているプロキシの種別によって異なります。たとえば、CloudHub プロキシには、デフォルトで 0.1 vCore の CPU と 500 MB のメモリが含まれています。

必要に応じて、​[Runtime Manager](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub#change-settings-of-a-deployed-application.adoc)​ からリソースの割り当てを変更します。

## [](#前提条件)前提条件

Runtime Fabric またはハイブリッドクラウド環境で作業する場合は、API プロキシをデプロイする前に、次の要件を満たしてください。

- Runtime Fabric
    
    - アカウントで「Manage APIs Configuratio (API 設定の管理)」および「Deploy API Proxies (API プロキシのデプロイ)」権限を取得する。
    - Mule バージョン 3.8.7、3.9.1, 4.1.2、またはそれ以降を使用する。
- Hybrid:
    
    - 非公開サーバーの場合、組織用に設定された Mule Runtime Engine (Mule) インスタンスへのアクセス権を取得する。
        
        Mule インスタンスをサーバーとして設定する方法についての詳細は、​[「Runtime Manager へのサーバーの追加」](https://docs.mulesoft.com/jp/runtime-manager/servers-create)​を参照してください。
    - Mule インスタンスと互換性のある Mule エージェントを使用して非公開サーバーを登録する。
        
        Mule バージョン 3.8 以降の場合は、Mule エージェント 1.9.0 を使用します。Mule 4.x の場合はリリースノートで指定された Mule Agent を使用します。

## [](#api-プロキシのデプロイ)API プロキシのデプロイ

プロキシをデプロイするには、以下の手順を完了します。

1. **\[Anypoint Platform\]**​ > ​**\[API Manager\]**​ に移動します。
2. **\[API Administration (API 管理)\]**​ で、​**\[Add API (API を追加)\]**​ をクリックし、​**\[Add new API (新しい API を追加)\]**​ をクリックします。
3. ランタイムとして ​**\[Mule Gateway (Mule ゲートウェイ)\]**​ を選択します。
4. **\[Proxy type (プロキシ種別)\]**​ で ​**\[Deploy a proxy application (プロキシアプリケーションをデプロイ)\]**​ を選択します。
5. プロキシアプリケーションのデプロイを選択した場合は、以下のオプションから​**対象種別**​を選択します。
    
    - **CloudHub 2.0**​: コンテナベースのクラウドインフラストラクチャで MuleSoft によってホストされている Mule Runtime を使用する場合は、このオプションを選択します。CloudHub 2.0 プロキシには、デフォルトで 0.1 vCore の CPU が含まれています。
        
        1. スペースを選択します。
            
            スペースについての詳細は、​[Shared Spaces](https://docs.mulesoft.com/cloudhub-2/ch2-shared-space-about) and [Private Spaces](https://docs.mulesoft.com/cloudhub-2/ch2-private-space-about)​を参照してください。
        2. **\[Runtime Version (ランタイムバージョン)\]**​ で、次の操作を実行します。
            
            1. **\[Runtime Channel (ランタイムチャネル)\]**​ を選択します。
            2. Mule Runtime の ​**\[Version (バージョン)\]**​ を選択します。
            3. **\[Java version (Java バージョン)\]**​ を選択します。
        3. **\[Proxy app name (プロキシアプリケーション名)\]**​ を入力します。
    - **CloudHub:**​ MuleSoft によってクラウドでホストされている Mule Runtime を使用する場合は、このオプションを選択します。CloudHub プロキシには、デフォルトで 0.1 vCore の CPU と 500 MB のメモリが含まれています。
        
        1. **\[Runtime Version (ランタイムバージョン)\]**​ で、次の操作を実行します。
            
            1. **\[Runtime Channel (ランタイムチャネル)\]**​ を選択します。
            2. Mule Runtime の ​**\[Version (バージョン)\]**​ を選択します。
            3. **\[Java version (Java バージョン)\]**​ を選択します。
        2. **\[Proxy app name (プロキシアプリケーション名)\]**​ を入力します。
    - **Hybrid (ハイブリッド):**​ Runtime Manager に登録されているオンプレミスサーバーで実行される Mule Runtime インスタンスを使用する場合、このオプションを選択します。
        
        詳細は、​[「Runtime Manager でのサーバーの登録」](https://docs.mulesoft.com/jp/runtime-manager/servers-create)​を参照してください。
        
        1. リストから接続先を選択するか、​**\[Add server (サーバーを追加)\]**​ をクリックします。
        2. **\[Proxy app name (プロキシアプリケーション名)\]**​ を入力します。
    - **Self-managed Server (自己管理型サーバー):**​ JAR ファイルを作成して、Runtime Manager に登録されていないオンプレミスサーバーで実行される Mule Runtime インスタンスに API プロキシをデプロイする場合、このオプションを選択します。詳細は、[On-Premises Mule Runtime Deployment Model](https://docs.mulesoft.com/on-premises/latest/mule-deployment-model)を参照してください。

API Manager で API プロキシを自己管理型サーバーにデプロイしても、プロキシはオンプレミスサーバーにデプロイされません。API Manager でプロキシをデプロイした後に、プロキシをオンプレミスサーバーにデプロイします。 . [新しい API プロキシ JAR ファイルをダウンロードします](https://docs.mulesoft.com/jp/api-manager/latest/download-proxy-task)​。 . [JAR ファイルをオンプレミスサーバーにデプロイします](https://docs.mulesoft.com/mule-runtime/latest/deploy-on-premises)​。

- **Runtime Fabric:**​ Runtime Fabric で管理された Mule Runtime Engine に API プロキシをデプロイする場合、\[Runtime Fabric\] を選択します。 詳細は、​[「Runtime Fabric への API プロキシのデプロイ」](https://docs.mulesoft.com/runtime-fabric/latest/proxy-deploy-runtime-fabric)​を参照してください。
    
    1. リストから対象を選択します。
    2. **\[Runtime Version (ランタイムバージョン)\]**​ で、次の操作を実行します。
        
        1. **\[Runtime Channel (ランタイムチャネル)\]**​ を選択します。
        2. Mule Runtime の ​**\[Version (バージョン)\]**​ を選択します。
        3. **\[Java version (Java バージョン)\]**​ を選択します。
    3. **\[Proxy app name (プロキシアプリケーション名)\]**​ を入力します。
        
        1. 以下のオプションから API を選択します。
- 管理する API を Exchange を介して共有している場合、​**\[Select API from Exchange (Exchange から API を選択)\]**​ をクリックします。
    
    1. **\[Select API (API を選択)\]**​ の下のリストから API をクリックします。必要に応じて、特定の API を検索できます。
    2. 最新バージョンを使用していない場合は、​**\[Asset type (アセットタイプ)\]**​、​**\[API version (API バージョン)\]**​、および ​**\[Asset version (アセットバージョン)\]**​ を更新します。
        
        Exchange でのバージョンについての詳細は、[アセットバージョン](https://docs.mulesoft.com/jp/exchange/asset-versions)を参照してください。
    3. **\[RAML/OAS\]**​ アセットタイプを選択した場合は、API の ​**\[Conformance Status (準拠状況)\]**​ を表示して、API が準拠していることを確認します。​**\[Conformance Status (準拠状況)\]**​ が非準拠の場合、デプロイ後に​**ガバナンスレポート**​を表示して、準拠の問題を見つけて修正します。​**ガバナンスレポート**​についての詳細は、[API インスタンスの管理](https://docs.mulesoft.com/jp/api-manager/latest/govern-api-instances)を参照してください。
- **\[Create new API (新しい API を作成)\]**​ をクリックします。
    
    1. 新しい API アセットの​**名前**​を入力します。
    2. 以下のオプションから​**アセットタイプ**​を選択します。
        
        - **REST API:**​ アセットに含める RAML または OAS API 定義ファイルがある場合は、このオプションを選択します。
            
            REST API の RAML または OAS ファイルをアップロードします。バージョン 2.0.0 以降ではネイティブ OAS サポートが追加されるので、OAS または RAML 仕様に推奨されるバージョンです。OAS API 仕様を API プロキシバージョン 1.0 以前にアップロードすると、API 仕様は RAML に変換されます。
        - **HTTP API:**​ アセットに含める API 定義ファイルがない場合は、このオプションを選択します。
        - **SOAP API:**​ WSDL API 定義ファイルまたはファイルへの外部リンクがある場合は、このオプションを選択します。
            
            SOAP API の WSDL ファイルをアップロードするか、ファイルへのリンクを追加します。  
            このオプションは、現時点では Flex Gateway ランタイムでは使用できません。
    3. 最新バージョンを使用していない場合は、​**\[Asset type (アセットタイプ)\]**​、​**\[API version (API バージョン)\]**​、および ​**\[Asset version (アセットバージョン)\]**​ を更新します。
        
        Exchange でのバージョンについての詳細は、[アセットバージョン](https://docs.mulesoft.com/jp/exchange/asset-versions)を参照してください。
    4. **\[RAML/OAS\]**​ アセットタイプを選択した場合は、API の ​**\[Conformance Status (準拠状況)\]**​ を表示して、API が準拠していることを確認します。\[Conformance Status (準拠状況)\] が非準拠の場合、デプロイ後に​**ガバナンスレポート**​を表示して、準拠の問題を見つけて修正します。​**ガバナンスレポート**​についての詳細は、[API インスタンスの管理](https://docs.mulesoft.com/jp/api-manager/latest/govern-api-instances)を参照してください。
        
        1. **\[Next (次へ)\]**​ をクリックします。
        2. ダウンストリーム設定を定義します。
            
            設定を確認するには展開します。
            
            <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目名</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
<th class="tableblock halign-left valign-top">注意事項</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Protocol (プロトコル)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">検証に HTTP と HTTPS のどちらを使用するかを指定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS を選択する場合、インバウンドトラフィックの TLS コンテキストを指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Inbound TLS (インバウンド TLS)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インバウンドトラフィックを保護するための TLS コンテキストを指定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule 4 以降でのみ使用できます。コンテキストを表示できない場合は、適切な権限があることを確認してください。Mule 3 環境で HTTPS を有効にするには、​<a href="https://docs.mulesoft.com/jp/api-manager/latest/enable-https-mule3-proxies" class="xref page">「Mule 3x での HTTPS の有効化」</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Port (ポート)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">表示されたポートが正しくない場合に使用する番号を指定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base Path (ベースパス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ホストルートに相対的なすべての API パスの URL プレフィックスを指定します。スラッシュ ​<code>/</code>​ で始まる必要があります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Instance label (インスタンス表示ラベル)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API の表示ラベルを指定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">同じ API の複数の管理インスタンスがある場合、各インスタンスを他のインスタンスと区別するための表示ラベルを追加します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Advanced Options (詳細オプション)</strong></p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer endpoint (コンシューマーエンドポイント)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンシューマーが要求の送信に使用するプロキシアプリケーションのアドレスを指定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client provider (クライアントプロバイダー)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API のクライアントプロバイダーを指定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform はデフォルトではクライアントプロバイダーとして機能します。外部クライアントプロバイダーを設定するには、​<a href="https://docs.mulesoft.com/jp/access-management/managing-api-clients" class="xref page">「クライアントプロバイダー」</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Timeout (要求タイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求がタイムアウトするまでの期間を指定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Proxy Version (プロキシバージョン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントに使用するプロキシのバージョンを指定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Service Name (サービス名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">WSDL サービスの名前。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">WSDL API でのみ使用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Service Port (サービスポート)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">WSDL サービスのポート。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">WSDL API でのみ使用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Service Namespace (サービス名前空間)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">WSDL サービスの名前空間。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">WSDL API でのみ使用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Enable Console (コンソールを有効化)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API 仕様を公開およびテストできるかどうかを指定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Console Path (コンソールパス)]</strong>​ に別のパス (​<code>/spec/*</code>​ など) を指定できます。関連付けられた API 定義がある場合にのみ使用できます。Mule 3 以降でのみ使用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Validations (検証)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">提供された仕様に対してインバウンド要求を検証するかどうかを指定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連付けられた API 定義がある場合にのみ使用できます。Mule 3 以降でのみ使用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>厳格な検証 (省略可能)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クエリパラメーターに対してインバウンド要求を検証するかどうかを指定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連付けられた API 定義がある場合にのみ使用できます。Mule 3 以降でのみ使用できます+</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User Domain (ユーザードメイン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API ゲートウェイドメインを使用するかどうかを指定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">設定で以前にプロキシデプロイメント対象として ​<strong>[Hybrid (ハイブリッド)]</strong>​ を選択した場合は、必ずこのオプションを選択してください。Mule 3.8 以降の API ゲートウェイドメインをインストールする必要があります。</p></td>
</tr>
</tbody>
</table>
        3. **\[Next (次へ)\]**​ をクリックします。
        4. アップストリーム設定を定義します。
            
            設定を確認するには展開します。
            
            <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目名</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
<th class="tableblock halign-left valign-top">注意事項</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Upstream URL (アップストリーム URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロキシまたは API にアクセスするための URL。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">たとえば、Exchange の API アセットの URL を使用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Outbound TLS (アウトバウンド TLS)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アウトバウンドトラフィックを保護するための TLS コンテキストを指定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule 4 以降でのみ使用できます。コンテキストを表示できない場合は、適切な権限があることを確認してください。</p></td>
</tr>
</tbody>
</table>
        5. **\[Next (次へ)\]**​ をクリックします。
        6. 選択内容を確認し、必要に応じて編集します。
        7. デプロイする準備ができたら、​**\[Save & Deploy (保存してデプロイ)\]**​ をクリックします。または、​**\[Save (保存)\]**​ を選択して API インスタンスを保存し、後でデプロイします。

## [](#関連情報)関連情報

- [HTTPS エンドポイントの設定](https://docs.mulesoft.com/jp/api-manager/latest/https-reference)