---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 66638c9290d1fdf7a71d3a4c168f7c6f7d549e25b84b3652605f9790692d77b2
title: API 仕様のパブリッシュ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/design-publish.md
canonical_url: https://docs.mulesoft.com/jp/design-center/design-publish
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dba79eb10f807ff3e93643b6b39fac8ff195443056943fa7fa06b5d233c9895c
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# API 仕様のパブリッシュ

API 仕様を他の開発者と共有する場合、Anypoint Exchange にパブリッシュできます。

## [](#始める前に)始める前に

プロジェクトを Anypoint Exchenge にパブリッシュする前に、参照されていないファイルを削除することをお勧めします。​_参照されていない_​ファイルは、プロジェクトのルートファイルから直接または間接的に参照されていません。

たとえば、ファイル ​`example.raml`​ がプロジェクト内のファイルの 1 つであり、プロジェクトのルートファイルが ​`!include`​ タグを使用して ​`example.raml`​ を参照していない場合、ルートファイルは ​`example.raml`​ を直接参照しません。ルートファイルからの参照のチェーン内にあるどのファイルも ​`example.raml`​ を直接参照していない場合、そのファイルはルートファイルから間接的に参照されません。そのため、​`example.raml`​ は参照されていないファイルとなり、おそらくプロジェクト内に含まれるべきではありません。

開始する前にそれらを削除しないと、Exchange にパブリッシュするオプションを選択したときに参照されていないファイルが検出され、それらをパブリッシュするかどうかのオプションが表示されます。

## [](#api-仕様のパブリッシュ)API 仕様のパブリッシュ

1. API Designer で、パブリッシュする API 仕様プロジェクトを開きます。
2. 仕様に連動関係がある場合は、​`Exchange Dependencies`​ の横にある更新ボタンをクリックして、Design Center にすべての連動関係の最新の状況とコンテンツが適用されるようにします。
3. **\[Publish (パブリッシュ)\]**​ をクリックし、​**\[Publish to Exchange (Exchange へのパブリッシュ)\]**​ をクリックします。
    
    ![API Designer から Exchange にパブリッシュするときに表示されるパブリッシュダイアログ](/mulesoft/current/ja-jp/design-center/_images/apid-publish-dialog-api-specs.png)

<table>
<tbody><tr>
<td><i class="conum" data-value="1"></i><b>1</b></td>
<td><strong>Asset version (アセットバージョン)</strong>​: Anypoint Exchange によって作成される、プロジェクト用のページの ​<strong>[Version (バージョン)]</strong>​ セクションに表示されるバージョン番号。この項目についての詳細は、「​<a href="#asset-version">アセットバージョン</a>​」を参照してください。</td>
</tr>
<tr>
<td><i class="conum" data-value="2"></i><b>2</b></td>
<td><strong>API version (API バージョン)</strong>​: API 仕様のバージョン番号。この項目についての詳細は、「​<a href="#api-version">API バージョン</a>​」を参照してください。
<div class="ulist">
<ul>
<li>
<p>次の条件を使用して、​<strong>[Asset version (アセットバージョン)]</strong>​ および ​<strong>[API version (API バージョン)]</strong>​ 項目が事前入力されるようになりました。</p>
<div class="ulist">
<ul>
<li>
<p>API 仕様でバージョンが定義されていない場合、推奨されるアセットバージョン項目と API バージョン項目にデフォルト値 ​<code>1.0.0</code>​ と ​<code>v1</code>​ が事前入力されます。</p>
</li>
<li>
<p>API 仕様で定義されたバージョンがアセットバージョン項目の推奨値 (​<code>1.0.3</code>​ など) と一致する場合、アセットバージョン項目にその値が事前入力され、API バージョン項目に ​<code>v</code>​ とメジャーアセットバージョン (​<code>v1</code>​ など) が事前入力されます。</p>
</li>
<li>
<p>API 仕様で定義されたバージョンが API バージョン項目の推奨値 (​<code>v2</code>​ など) と一致する場合、API バージョン項目にその値が事前入力され、アセットバージョン項目に抽出されたメジャー値 (​<code>2.0.0</code>​ など) が事前入力されます。</p>
</li>
<li>
<p>API 仕様で定義されたバージョンが異なる文字列 (​<code>7.4</code>​ など) である場合、API バージョン項目にその値が事前入力され、アセットバージョン項目にそのデフォルト値 (​<code>1.0.0</code>​) が事前入力されます。</p>
</li>
<li>
<p>API にすでに Exchange にパブリッシュされたバージョン (​<code>3.2.5</code>​ など) がある場合、API 仕様で定義されたバージョンを変更することなく新しいバージョンをパブリッシュすると、アセットバージョン項目に以前の値から 1 つ増加した値 (​<code>3.2.6</code>​) が事前入力され、API バージョン項目は同じままになります。</p>
</li>
</ul>
</div>
</li>
</ul>
</div></td>
</tr>
<tr>
<td><i class="conum" data-value="3"></i><b>3</b></td>
<td><strong>LifeCycle State (ライフサイクル状態)</strong>​: アセットのライフサイクル状態。アセットは API Designer から ​<strong>[Development (デプロイメント)]</strong>​ または ​<strong>[Stable (安定)]</strong>​ としてパブリッシュできます。API Designer からアセットを非推奨にすることはできません。</td>
</tr>
<tr>
<td><i class="conum" data-value="4"></i><b>4</b></td>
<td><strong>Business group ID (ビジネスグループ ID)</strong>​: プロジェクトが属する Anypoint Platform のビジネスユニットの ID。</td>
</tr>
<tr>
<td><i class="conum" data-value="5"></i><b>5</b></td>
<td><strong>[Asset name (アセット名)]</strong>​: Anypoint Exchange がパブリッシュされたプロジェクトを識別するために使用する名前。</td>
</tr>
<tr>
<td><i class="conum" data-value="6"></i><b>6</b></td>
<td><strong>Asset ID (アセット ID)</strong>​: Anypoint Exchange がパブリッシュされたプロジェクトを識別するために使用する一意の ID。同じ ID のパブリッシュ済みアセットがない場合、デフォルトを使用する必要があります。</td>
</tr>
</tbody></table>

1. 必須項目の入力が完了したら、​**\[Publish to Exchange (Exchange にパブリッシュ)\]**​ をクリックします。
    
    プロジェクトにルートファイルから直接的または間接的に参照されていないファイルが残っている場合は、ダイアログが開き、参照されていないファイルを含むプロジェクトをパブリッシュするかどうかが尋ねられます。デフォルトでは、API Designer は Anypoint Exchenge にパブリッシュされたプロジェクトからこれらのファイルを削除します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">2017 年 4 月より前にリリースされたバージョンの Anypoint Platform を使用しており、Exchange へのパブリッシュ中にアセットを API Manager に追加する場合は、​<strong>[Add to API Manager (API Manager に追加)]</strong>​ を選択します。この機能は、それ以降のバージョンでは使用できません。代わりに、API Manager の API インスタンスを Exchange のアセットにリンクできます。</td></tr></tbody></table>

## [](#asset-version)アセットバージョン

Anypoint Exchange では、パブリッシュされた API 仕様ごとにアセットバージョン番号が必要です。セマンティックバージョン管理ルールを使用して、アセットバージョンを指定する必要があります。詳細は、​[「アセットのバージョンを変更する」](https://docs.mulesoft.com/jp/exchange/to-change-raml-version)​を参照してください。

パブリッシュダイアログの ​**\[Asset version (アセットバージョン)\]**​ 項目のコンテンツは、次のように条件によって異なります。

- 仕様を初めてパブリッシュする場合、セマンティックバージョン管理スキームに基づいて任意の有効な番号を使用できます。一般的な開始バージョンは ​`1.0.0`​ です。
- 仕様を再パブリッシュする場合、​**\[Asset version (アセットバージョン)\]**​ 項目には、API Designer によって既存のパッチレベル番号を 1 ずつ増分した値が自動的に入力されます。この番号を変更できますが、すでに使用されているバージョン番号を使用してこの API の安定バージョンをパブリッシュすると、再パブリッシュは失敗します。
- 仕様を再パブリッシュして ​`Development`​ を選択する場合、以前にパブリッシュされた API の開発バージョンと同じ番号を使用できますが、以前にパブリッシュされた安定バージョンと同じ番号は使用できません。

## [](#api-version)API バージョン

Anypoint Exchange では、パブリッシュされた API 仕様ごとに API バージョン番号が必要です。

パブリッシュダイアログの ​**\[API version (API バージョン)\]**​ 項目のコンテンツと状態は、次のように条件によって異なります。

- 仕様にすでにバージョンが含まれている場合、パブリッシュダイアログで更新することはできません。
- 仕様にバージョンが含まれていない場合、​**\[API version (API バージョン)\]**​ 項目にバージョンを入力する必要があります。

## [](#関連情報)関連情報

- [アセットのパブリッシュワークフロー](https://docs.mulesoft.com/jp/exchange/workflow-sharing-assets)
- [アセット情報の探索](https://docs.mulesoft.com/jp/exchange/asset-details)
- [アセットのバージョンを変更する](https://docs.mulesoft.com/jp/exchange/to-change-raml-version)
- [API インスタンス](https://docs.mulesoft.com/jp/api-manager/latest/api-instance-landing-page)