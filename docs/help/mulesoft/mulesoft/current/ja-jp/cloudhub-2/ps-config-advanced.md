---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8be9b3df891808e9190865a221e296f345c42819927ead35cc68c1b264ada12e
title: 高度な非公開スペース設定の定義
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub-2/ps-config-advanced.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub-2/ps-config-advanced
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 754cf834fb5a0c7a69cb37ff7571b46125737ff104307a84ebef108d28b54c08
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
# 高度な非公開スペース設定の定義

**\[Advanced (詳細)\]**​ タブのオプションを使用して、次の操作を実行します。

- イングレスロードバランサーが HTTP 要求を処理する方法を設定する。
- 読み取り応答タイムアウトを指定する。
    
    この値は、CloudHub 2.0 が Mule アプリケーションからの応答を待機する時間です。 指定された時間内にデータが送受信されない場合、CloudHub 2.0 は 504 エラーで要求を削除します。
- イングレスロードバランサーのログレベルを設定し、ログをダウンロードする。
- Amazon Web Services (AWS) サービスロールを設定する。

## [](#http-要求と読み取り応答タイムアウトを設定する)HTTP 要求と読み取り応答タイムアウトを設定する

HTTP 要求を変更すると、最大 5 秒間アプリケーションに到達できない可能性があります。

1. Anypoint Platform から、​**\[Runtime Manager\]**​ > ​**\[Private Spaces (非公開スペース)\]**​ を選択します。
2. 管理する非公開スペースの名前を選択します。
3. **\[Advanced (詳細)\]**​ タブをクリックします。
4. 非公開スペースでインバウンドトラフィックを受け入れる方法を設定します。
    
    CloudHub 2.0 では、安全でない HTTP 要求のみを受け入れることはできません。
    
    **\[HTTP Requests (HTTP 要求)\]**​ リストから、次のいずれかを選択します。
    
    - **Redirect to HTTPS (HTTPS にリダイレクト)**
        
        HTTPS プロトコルを使用して同じ URL に HTTP 要求をリダイレクトします。
    - **Accept HTTP (HTTP を受け入れる)**
        
        デフォルトの SSL エンドポイントで HTTP プロトコルを使用してインバウンド要求を受け入れます。
    - **Drop HTTP (HTTP を削除)**
        
        HTTP 要求を警告なしで削除します。
5. 読み取り応答タイムアウト値を指定します。
    
    デフォルトタイムアウトは 300 秒です。
6. **\[Save Changes (変更を保存)\]**​ または ​**\[Discard Changes (変更を破棄)\]**​ をクリックします。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">最大要求サイズは 1 GB です。</td></tr></tbody></table>

## [](#configure-ingress-load-balancer-log-levels)デフォルトのイングレスロードバランサーログレベルを設定する

CloudHub 2.0 では、非公開スペースにデプロイされたすべてのアプリケーションのログファイルに書き込まれるメッセージのデフォルトの重要度レベルを指定できます。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">さらに詳細なログレベルは、パフォーマンスに影響を与える可能性があります。</td></tr></tbody></table>

1. Anypoint Platform から、​**\[Runtime Manager\]**​ > ​**\[Private Spaces (非公開スペース)\]**​ を選択します。
2. 管理する非公開スペースの名前を選択します。
3. **\[Advanced (詳細)\]**​ タブをクリックします。
4. ドロップダウンリストからデフォルトの​[ログレベル](#ingress-load-balancer-log-levels)​を選択します。
5. **\[Save Changes (変更を保存)\]**​ または ​**\[Discard Changes (変更を破棄)\]**​ をクリックします。

## [](#configure-custom-ingress-load-balancer-log-levels)カスタムイングレスロードバランサーログレベルを設定する

CloudHub 2.0 では、トラブルシューティングなどのために、特定の IP アドレスのログファイルに書き込まれるメッセージのデフォルトの重要度レベルを指定できます。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">さらに詳細なログレベルは、パフォーマンスに影響を与える可能性があります。</td></tr></tbody></table>

1. Anypoint Platform から、​**\[Runtime Manager\]**​ > ​**\[Private Spaces (非公開スペース)\]**​ を選択します。
2. 管理する非公開スペースの名前を選択します。
3. **\[Advanced (詳細)\]**​ タブをクリックします。
4. カスタムログレベルを設定します。
    
    1. IP アドレスを入力し、ドロップダウンリストからその​[ログレベル](#ingress-load-balancer-log-levels)​を選択します。
    2. **\[Add IP Address (IP アドレスの追加)\]**​ をクリックして、追加のカスタムログレベルを入力します。
    3. カスタムログレベルを削除するには、エントリのゴミ箱アイコン (​**\[Delete (削除)\]**​) をクリックします。
5. **\[Save Changes (変更を保存)\]**​ または ​**\[Discard changes (変更を破棄)\]**​ をクリックします。

## [](#ingress-load-balancer-log-levels)イングレスロードバランサーログレベル

IP アドレス絞り込みのデフォルトのログレベルは ​`[DEBUG (デバッグ)]`​ です。

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 1. イングレスロードバランサーログレベル</caption>
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">レベル</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Error (エラー) (推奨)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>例外が発生した場合などのエラーメッセージのみ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Debug (デバッグ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デバッグメッセージ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Trace (トレース)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>イングレスと API 間のパス、ヘッダー、状態、タイムラインなどのアプリケーションメタデータを追跡して、コラボレーションを促進</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Info (情報)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>有益情報のメッセージ</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#download-ingress-load-balancer-logs)イングレスロードバランサーログをダウンロードする

イングレスロードバランサーログをダウンロードする手順は、次のとおりです。

1. Anypoint Platform から、​**\[Runtime Manager\]**​ > ​**\[Private Spaces (非公開スペース)\]**​ を選択します。
2. 管理する非公開スペースの名前を選択します。
3. **\[Advanced (詳細)\]**​ タブをクリックします。
4. **\[Download Logs (ログをダウンロード)\]**​ をクリックします。

## [](#configure-aws-role)AWS サービスロールを設定する

AWS で Identity and Access Management (IAM) ロールが設定されている場合、そのロールを非公開スペースに関連付けることができます。非公開スペースは、AWS の IAM ロールから権限を受け取り、AWS リソースにアクセスできます。AWS でこの機能を設定するには、以下を行います。

- Anypoint Platform で生成される一意の AWS IAM ロール名を使用します。
- 非公開スペースが設定された組織の組織 ID を使用します。
- この機能を使用するには、ポート 443 でアウトバウンドトラフィックを許可します。

詳細は、 [「IAM ロール」](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html)​を参照してください。

1. Anypoint Platform から、​**\[Runtime Manager\]**​ > ​**\[Private Spaces (非公開スペース)\]**​ を選択します。
2. 管理する非公開スペースの名前を選択します。
3. **\[Advanced (詳細)\]**​ タブをクリックします。
4. **\[Enable AWS Service Role (AWS サービスロールを有効化)\]**​ をクリックします。
5. **\[Save Changes (変更を保存)\]**​ または ​**\[Discard changes (変更を破棄)\]**​ をクリックします。
    
    一意のサービスロール名が生成され、このロールを使用して AWS の Identity and Access Management を設定できます。ロールの生成には数分かかることがあります。ロール名が表示されない場合は、ページを更新してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">非公開スペースごとに設定できる AWS サービスロールは 1 つのみです。</td></tr></tbody></table>

## [](#関連情報)関連情報

- AWS ドキュメントの [「IAM ロール」](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html)