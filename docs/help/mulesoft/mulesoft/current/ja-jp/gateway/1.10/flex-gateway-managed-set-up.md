---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a58fd6ae05becbf05c15c92413afe3a195d9a00e48db28f84508776e25fb17f9
title: CloudHub 2.0 への管理 Flex Gateway のデプロイ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-gateway-managed-set-up.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-gateway-managed-set-up
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a98c4f718d413eaecee2493307926d26ac1777f4ba9feb186158142661b7501e
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# CloudHub 2.0 への管理 Flex Gateway のデプロイ

完全にクラウドでホストされたゲートウェイを起動するには、管理 Flex Gateway を CloudHub 2.0 非公開スペースにデプロイします。公開エンドポイントを公開して管理 Flex Gateway を非公開スペースへのイングレスとして設定するか、内部トラフィックのみを処理するようにゲートウェイを設定します。非公開スペースが共有されるそれぞれの環境に 1 つまたは複数の管理ゲートウェイを用意できます。ゲートウェイでは、ゲートウェイの同じ環境からの API または外部ネットワークの API を保護できます。

## [](#始める前に)始める前に

Flex Gateway の使用を始める前に、以下を確認します。

- ゲートウェイをデプロイするビジネスグループに管理 Flex Gateway リソースがあることを確認します。管理 Flex Gateway リソースをビジネスグループに再割り当てするには、​[「既存のビジネスグループ間のリソースの再配信」](https://docs.mulesoft.com/jp/access-management/business-groups#redistribute-resources)​を参照してください。
- CloudHub 2.0 に非公開スペースを作成したか、他の誰かが作成した非公開スペースへのアクセス権があることを確認します。非公開スペースを作成するには、[Creating Private Spaces](https://docs.mulesoft.com/cloudhub-2/ps-create-configure)を参照してください。

## [](#管理-flex-gateway-をデプロイする)管理 Flex Gateway をデプロイする

1. Anypoint ユーザー名とパスワードを使用して、 [Anypoint Platform](https://anypoint.mulesoft.com/login/)​ にログインします。
2. **\[Runtime Manager\]**​ を選択します。
3. 管理ゲートウェイをデプロイする環境にいることを確認します。
4. サイドナビゲーションパネルで、​**\[Flex Gateways\]**​ をクリックします。
5. **\[Managed Flex Gateway (管理 Flex Gateway)\]**​ をクリックします。
6. **\[Add Managed Flex Gateway (管理 Flex Gateway を追加)\]**​ をクリックします。
7. **\[Gateway Name (ゲートウェイ名)\]**​ を入力します。
8. 管理 Flex Gateway をデプロイする非公開スペースを ​**\[Deployment Target (デプロイメント対象)\]**​ として選択します。
9. **\[Release Channel (リリースチャネル)\]**​ を選択します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リリースチャネル</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>説明</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Edge</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このチャネルでは、新しいマイナーバージョンが 4 か月ごとにリリースされます。最新機能が含まれ、サポート期間が短くなっています。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Long-Term Support (長期サポート)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このチャネルでは、新しいマイナーバージョンが年に 1 回リリースされます。</p>
</div></div></td>
</tr>
</tbody>
</table>
    
    リリースチャネル間の違いについての詳細は、[Flex Gateway バージョンのライフサイクル](https://docs.mulesoft.com/jp/gateway/1.10/flex-gateway-version-lifecycle)を参照してください。
10. **\[Version (バージョン)\]**​ を選択します。
    
    さらに新しいバージョンが特に必要でない限り、最新バージョンを選択してください。
11. **\[Flow Plans (フロープラン)\]**​ を選択します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Size (サイズ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>説明</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Small Managed Flex Gateway (小規模管理 Flex Gateway)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>テストやステージングの目的に使用します。小規模管理 Flex Gateway では、最大 50 個の API、1 秒あたり最大 100 件の要求をデプロイできます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Large Managed Flex Gateway (大規模管理 Flex Gateway)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>本番目的に使用します。大規模管理 Flex Gateway では、最大 500 個の API、1 秒あたり最大 500 件の要求をデプロイできます。</p>
</div></div></td>
</tr>
</tbody>
</table>
    
    管理 Flex Gateway についての詳細は、​[「管理 Flex Gateway の制限」](https://docs.mulesoft.com/jp/gateway/1.10/flex-review-prerequisites#managed-flex-gateway-limits)​を参照してください。
12. **\[Advanced options (詳細オプション)\]**​ を設定します。
    
    イングレス
    
    - **Public endpoint (公開エンドポイント)**​:
        
        1. 目的の非公開スペースの ​**\[Domain (ドメイン)\]**​ を選択します。
            
            詳細は、[Creating Private Spaces](https://docs.mulesoft.com/cloudhub-2/ps-create-configure)を参照してください。
        2. **\[Host (ホスト)\]**​ を入力します。
        3. **\[Add Endpoint (エンドポイントを追加)\]**​ をクリックして異なるドメインにエンドポイントをさらに追加します。
            
            管理 Flex Gateway では非公開スペースのドメインごとに 1 つの ​**\[Public endpoint (公開エンドポイント)\]**​ がサポートされます。
    - **Ingress options (イングレスオプション)**​:
        
        - **Forward SSL Session (SSL セッションを転送)**​:
            
            セッション中に SSL 転送を有効にします。
            
            SSL は、主にクライアント認証で使用されます。詳細は、[クライアント認証の有効化](https://docs.mulesoft.com/jp/anypoint-security/enable-client-authentication)を参照してください。 SSL 転送は、HTTP リクエストヘッダーでクライアント証明書の詳細を転送して、ゲートウェイで使用できるようにします。 これらの項目は、認証済みクライアントを識別し、ゲートウェイポリシーが ID を判別して使用できるようにします。
            
            次のヘッダーを使用できます。
            
            <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ヘッダー名</th>
<th class="tableblock halign-left valign-top">値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x-ssl-client-verify</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SUCCESS/FAIL</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x-ssl-issuer</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアント証明書発行者</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x-ssl-client-serial</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアント証明書シリアル番号</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x-ssl-client-dn</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアント証明書 DN 項目のコンテンツ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x-ssl-client-cert</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアント証明書のコンテンツ</p>
</div></div></td>
</tr>
</tbody>
</table>
        - **Last-mile Security (Last -Mile セキュリティ)**
            
            転送された HTTPS 接続の TLS の終了と復号化がゲートウェイで行われることを指定します。
    
    プロパティ
    
    管理 Flex Gateway が応答またはアイドル接続を待機する期間を設定するには、タイムアウトプロパティを設定します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パラメーター</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>説明</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Upstream Connection Idle Timeout (アップストリーム接続アイドルタイムアウト)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アップストリーム接続がクライアント要求を受信せずにアイドル状態を続けられる時間。アップストリーム応答はこのタイムアウトに含まれません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Upstream Response Timeout (アップストリーム応答タイムアウト)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flex Gateway が要求を送信した時点からアップストリームサービスが応答する必要がある時間。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>ストリームアイドルタイムアウト</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ストリームが追加のクライアント要求またはアップストリーム応答を受信せずにアイドル状態を続けられる時間。</p>
</div></div></td>
</tr>
</tbody>
</table>
    
    ログ
    
    - **Forward application logs to Anypoint Monitoring (Anypoint Monitoring にアプリケーションログを転送)**​:
        
        Anypoint Monitoring に Flex Gateway ログを転送します。無効にすると、ログは Runtime Manager のみで使用できます。
    - **Additional Log Levels (追加のログレベル)**​:
        
        - **INFO (情報)**​: 有益情報のメッセージ
        - **DEBUG (デバッグ)**​: デバッグメッセージ
        - **WARNING (警告)**​: 警告メッセージ
        - **ERROR (エラー)**​: 例外が発生した場合などのエラーメッセージ
        - **FATAL (致命的)**​: アプリケーションが失敗した場合の致命的なメッセージ
    
    トレース
    
    - **Distributed tracing (分散トレース)**​:
        
        管理 Flex Gateway の OpenTelemetry 分散トレースデータを生成できます。有効にすると、サンプリングパーセンテージを設定できます。
    - **Sampling percentage (サンプリングパーセンテージ)**​:
        
        全体の分散トレースサンプリングパーセンテージを設定します。この設定は、​`全体`​のサンプリングパーセンテージに対応します。ここでサンプリングパーセンテージを 0 以外の値に設定すると、​`クライアント`​および​`ランダム`​のサンプリングパーセンテージはデフォルトで 100% に設定されます。
        
        トレースポリシーを使用して API ごとのサンプリングパーセンテージのみを指定する場合は、​**\[Sampling percentage (サンプリングパーセンテージ)\]**​ を 0 に設定してください。
13. **\[Save & deploy (保存してデプロイ)\]**​ をクリックします。

## [](#管理-flex-gateway-を設定を編集する)管理 Flex Gateway を設定を編集する

管理 Flex Gateway を設定を編集する手順は、次のとおりです。

1. Anypoint Platform から、​**\[Runtime Manager\] > \[Flex Gateways (Flex Gateway)\]**​ を選択します。
2. 管理 Flex Gateway 名をクリックします。
3. ナビゲーションメニューで \[Settings (設定)\] をクリックします。
4. 必要な編集を行います。
5. **\[Apply changes (変更を適用)\]**​ をクリックします。

## [](#エンドポイントを削除する)エンドポイントを削除する

エンドポイントを変更する手順は、次のとおりです。

1. Anypoint Platform から、​**\[Runtime Manager\] > \[Flex Gateways (Flex Gateway)\]**​ を選択します。
2. 管理 Flex Gateway 名をクリックします。
3. ナビゲーションメニューで \[Settings (設定)\] をクリックします。
4. **\[Advanced options (詳細オプション)\]**​ をクリックします。
5. **\[Public endpoint (公開エンドポイント)\]**​ 行で、​**\[X\]**​ (削除) をクリックします。
6. **\[Apply changes (変更を適用)\]**​ をクリックします。

## [](#次のステップ)次のステップ

- [Flex Gateway の要件と制限](https://docs.mulesoft.com/jp/gateway/1.10/flex-review-prerequisites)
- [自己管理 Flex Gateway の設定](https://docs.mulesoft.com/jp/gateway/1.10/flex-gateway-set-up)