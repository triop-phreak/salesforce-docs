---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a559d026d29dacece58e88970a2d3c085c09aef7929e95bd43a87fa38b6c7519
title: Anypoint Code Builder のプロキシの使用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/ref-proxy-settings.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/ref-proxy-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 460ef95262ff38f38750c2abf40b31d6aa1d04f7e8fbaa31e16993c8fe3d0a01
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# Anypoint Code Builder のプロキシの使用

![logo desktop IDE](/mulesoft/current/ja-jp/_/img/logos/deployment-desktop-ide.png "Desktop IDE") Desktop IDE

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Visual Studio Code (VS Code) でプロキシ設定を定義することで、Exchange へのパブリッシュ、Anypoint Platform へのログイン、アプリケーションの実行またはデバッグなど、ネットワークに依存する機能を Anypoint Code Builder で実行します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">プロキシ設定はクラウド IDE では機能しません</td></tr></tbody></table>

## [](#プロキシの設定を始める前に)プロキシの設定を始める前に

VS Code でプロキシ設定を定義する前に、次の点を考慮してください。

- プロキシ URL を設定する場合、​`protocol`​ は ​`HTTP`​ または ​`SOCKS`​ です。次に例を示します。
    
    - PROTOCOL://username:password@host:port
    - PROTOCOL://host:port
        
        <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Anypoint Code Builder では、認証を使用しない ​<code>SOCKS</code>​ プロキシはサポートされていますが、基本認証を使用する ​<code>SOCKS</code>​ プロキシはサポートされていません。</td></tr></tbody></table>
- Anypoint Code Builder は次の項目を無視し、プロキシ URL と非プロキシリストから設定を読み取ります。
    
    - Proxy Authorization (プロキシ認証)
    - Proxy Kerberos Service Principal (プロキシ Kerberos サービスプリンシパル)
    - Proxy Strict SSL (プロキシの厳密な SSL)
- 特定のホストをプロキシから除外するには、​**\[Proxy bypass (プロキシバイパス)\]**​ 設定を使用します。

## [](#vs-code-でプロキシ設定を定義する)VS Code でプロキシ設定を定義する

Anypoint Code Builder のプロキシ設定を定義する手順は、次のとおりです。

1. VS Code を開きます。
2. VS Code 設定を開きます。
    
    1. Windows の場合は、​**\[File (ファイル)\] > \[Preferences (プリファレンス)\] > \[Settings (設定)\]**​ に移動します。
    2. macOS の場合は、​**\[Code (コード)\] > \[Settings (設定)\] > \[Settings (設定)\]**​ に移動します。
3. 設定の検索バーで「proxy」(プロキシ) を検索します。
4. プロキシ URL と非プロキシ設定を定義します。
5. Maven ​`settings.xml`​ ファイルでプロキシ設定を定義します。設定手順については、 [「Configure a Proxy in Maven (Maven でプロキシを設定する)」](https://maven.apache.org/guides/mini/guide-proxies.html)​を参照してください。
6. \[Proxy Support (プロキシサポート)\] 設定を \[override (上書き)\] または \[on (オン)\] に設定します。
7. 変更を適用するには、VS Code を再起動します。

## [](#anypoint-platform-の-url-を許可リストに追加する)Anypoint Platform の URL を許可リストに追加する

組織で許可リストを使用している場合は、次の Anypoint Code Builder および Anypoint Platform URL を追加します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">MuleSoft</th>
<th class="tableblock halign-left valign-top">URL</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Platform サービス: CloudHub、Exchange、コアサービス</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>https://(*).anypoint.mulesoft.com (/*)</p>
</li>
<li>
<p>https://repository.mulesoft.org/(*)</p>
</li>
<li>
<p>https://(*).cloudhub.io/(*/)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange からダウンロードしたアセット</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>https://exchange2-asset-manager-kprod.s3.amazonaws.com (/​*​)</p>
</li>
<li>
<p>https://exchange2-asset-manager-kprod-eu.s3.eu-central-1.amazonaws.com (/​*​)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Portal のリソース</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>https://exchange2-file-upload-service-kprod.s3.amazonaws.com (/​*​)</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">サードパーティ</th>
<th class="tableblock halign-left valign-top">URL</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Eclipse ライブラリと Eclipse 更新サイト</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>https://download.eclipse.org/eclipse/updates (/​*​)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MuleSoft Maven リポジトリとコネクタの更新サイト</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>https://repo.maven.apache.org/maven2 (/​*​)</p>
</li>
<li>
<p>https://repo1.maven.org/maven2 (/​*​)</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><strong>Login</strong>​ や ​<strong>Exchange</strong>​ 操作などの Web ブラウザーを使用するサービスの場合、ブラウザーのネットワーク要件についてはブラウザーのドキュメントを参照してください。外部 ID プロバイダー (IdP) を使用する場合は、他のサードパーティドメインにも権限を付与する必要があります。</td></tr></tbody></table>