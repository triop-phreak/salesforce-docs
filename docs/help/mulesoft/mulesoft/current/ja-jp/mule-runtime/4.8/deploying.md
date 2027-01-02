---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0e9a9d8614434401b909a7913316c4a324e51bdbec51810e5fbf5bf541e309bb
title: Mule アプリケーションのデプロイ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.8/deploying.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.8/deploying
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6ea9f98fbbd04e24bb7a46a8c83561caafadc778cb62e0cbb3dfb548b644c77a
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.8"
latest: false
---
# Mule アプリケーションのデプロイ

すべての Mule アプリケーションは、Mule Runtime Engine インスタンスにデプロイして実行する必要があります。MuleSoft は、CloudHub、Anypoint Runtime Fabric、オンプレミス Mule インスタンスの 3 種類のデプロイメント対象をサポートします。

CloudHub や Anypoint Runtime Fabric にアプリケーションをデプロイする場合は、アプリケーションの実行に必要な Mule Runtime Engine インスタンスをこれらのサービスが自動的に管理します。

オンプレミスにアプリケーションをデプロイする場合は Mule Runtime Engine をインストールする必要があります。  
オンプレミスへのデプロイメント特有の詳細については、​[「オンプロミスデプロイモデル」](https://docs.mulesoft.com/jp/mule-runtime/4.8/mule-deployment-model)​を参照してください。

また、各デプロイメント対象にアプリケーションをデプロイするためにさまざまなツールを利用できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 33.3333%;">
<col style="width: 50.0001%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">デプロイメント対象</th>
<th class="tableblock halign-left valign-top">利用可能なデプロイメントツール</th>
<th class="tableblock halign-left valign-top">Mule Runtime Engine のインストール</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Anypoint Studio</p>
</li>
<li>
<p>Anypoint Runtime Manager</p>
</li>
<li>
<p>Anypoint Platform CLI</p>
</li>
<li>
<p>Mule Maven プラグイン</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CloudHub ワーカーがデプロイプロセスの一貫として Mule インスタンスを起動するため、Mule Runtime Engine のインストールは不要です。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub 2.0</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Anypoint Studio</p>
</li>
<li>
<p>Anypoint Runtime Manager</p>
</li>
<li>
<p>Anypoint Platform CLI</p>
</li>
<li>
<p>Mule Maven プラグイン</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CloudHub レプリカがデプロイプロセスの一貫として Mule インスタンスを起動するため、Mule Runtime Engine のインストールは不要です。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Runtime Fabric</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Anypoint Runtime Manager</p>
</li>
<li>
<p>Anypoint Platform Private Cloud Edition での Runtime Manager</p>
</li>
<li>
<p>Mule Maven プラグイン</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Anypoint Runtime Fabric がデプロイプロセスの一貫として内部で Mule インスタンスを起動するため、Mule Runtime Engine のインストールは不要です。</p>
</li>
<li>
<p>使用するインフラストラクチャへの Anypoint Runtime Fabric のインストールは必要です。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オンプレミス</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Anypoint Studio</p>
</li>
<li>
<p>Anypoint Runtime Manager</p>
</li>
<li>
<p>Anypoint Platform Private Cloud Edition での Runtime Manager</p>
</li>
<li>
<p>Anypoint Platform CLI</p>
</li>
<li>
<p>Mule Maven プラグイン</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>使用するインフラストラクチャへの Mule Runtime Engine のインストールは必要です。</p>
</li>
<li>
<p>Mule インスタンスのインストールと設定はユーザーの責任となります。</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [CloudHub](https://docs.mulesoft.com/cloudhub/)
- [CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/)
- [Anypoint Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/)
- [Anypoint Runtime Manager](https://docs.mulesoft.com/jp/runtime-manager/)
- [Anypoint Platform Private Cloud Edition](https://docs.mulesoft.com/private-cloud/latest/)
- [共有リソース](https://docs.mulesoft.com/jp/mule-runtime/4.8/shared-resources)
- [Mule 高可用性クラスター](https://docs.mulesoft.com/jp/mule-runtime/4.8/mule-high-availability-ha-clusters)