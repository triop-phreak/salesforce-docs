---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f7ac4a85b80bba3d53436bb0bb2439a60b56adbc74d90a502aa1870c93b65e1c
title: プロキシの設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/proxy-settings-task.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/proxy-settings-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a89277eb229d7387531585b78a2d886c77e4655fd8592dbd3b87b0bed36d2abb
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# プロキシの設定

プロキシサーバーの背後にコンピューターがあり、そのコンピューターをインターネットに接続してプラグインのダウンロードと更新のインストールを行う必要がある場合、Anypoint Studio でプロキシ設定を定義できます。

Anypoint Studio では、認証済みプロキシと非認証プロキシの設定がサポートされます。

1. お使いの OS に合った方法でプリファレンスビューを開きます。  
    
    - MacOS では、​**\[Anypoint Studio\]**​ > ​**\[Preferences…​ (プリファレンス…​)\]**​ に移動するか、​`cmd + ,`​ を押します。
    - Windows および Linux では、​**\[Window (ウィンドウ)\]**​ > ​**\[Prefereces…​ (プリファレンス…​)\]**​ に移動します。
2. **\[General (一般)\]**​ の下で ​**\[Network Connections (ネットワーク接続)\]**​ を選択します。
3. \[Active Provider (アクティブなプロバイダー)\] を選択します。  
    
    - **\[Direct (直接)\]**​ では、Anypoint Studio はプロキシサーバーを使用せずに接続を開きます。
    - **\[Manual (手動)\]**​ では、Anypoint Studio は、下のオプションで定義された設定を使用して、接続を開きます。
    - **\[Native (ネイティブ)\]**​ では、Anypoint Studio は、Anypoint Studio がインストールされている OS で検出された設定を使用して、接続を開きます。
4. スキーマごとにプロキシエントリを選択してそのホストとポート番号を設定する場合は、​**\[Edit (編集)\]**​ をクリックします。
    
    認証済みプロキシを使用している場合は、​**\[Requires Authentication (認証が必要)\]**​ を選択し、​**\[User (ユーザー)\]**​ と ​**\[Password (パスワード)\]**​ 項目を入力します。
5. 必要に応じて、プロキシにバイパスを追加できます。これは、プロキシを使用してはならないホストのリストです。
    
    **\[Add Host…​ (ホストを追加…​)\]**​ をクリックして、プロキシバイパスリストにホスト名を追加します。
    
    手動プロバイダーを設定する場合は、​`localhost`​ と ​`127.0.0.1`​ のデフォルトのバイパスを無効にしないでください。このバイパスを無効にした場合、Studio 内の埋め込み Mule Runtime がアプリケーションにアクセスできなくなります。

プロキシ設定に変更を適用した場合、Anypoint Studio は、メタデータの取得に使用される Mule インスタンスを再起動し、アウトバウンド接続をテストします。 これが失敗する場合は、​**\[Preferences (プリファレンス)\]**​ > ​**\[Tooling (ツール)\]**​ に移動し、​**\[Restart Instance (インスタンスを再起動)\]**​ をクリックして、インスタンスを手動で再起動します。

## [](#プロキシ設定リファレンス)プロキシ設定リファレンス

このセクションでは、Anypoint Studio からネットワーク接続を設定するためのオプションについて説明します。

この設定オプションには、​**\[Preferences…​ (プリファレンス)\]**​ > ​**\[General (一般)\]**​ > ​**\[Network Connections (ネットワーク接続)\]**​ からアクセスできます。

![proxy settings reference 4eeb1](/mulesoft/current/ja-jp/studio/7.x/_images/proxy-settings-reference-4eeb1.png)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">オプション</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Active Provider (アクティブなプロバイダー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続を開くときに使用する設定プロファイルを指定します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>[Direct (直接)]</strong>​ では、Anypoint Studio はプロキシサーバーを使用せずに接続を開きます。</p>
</li>
<li>
<p><strong>[Manual (手動)]</strong>​ では、Anypoint Studio は、下のオプションで定義された設定を使用して、接続を開きます。</p>
</li>
<li>
<p><strong>[Native (ネイティブ)]</strong>​ では、Anypoint Studio は、Anypoint Studio が実行されている OS で検出された設定を使用して、接続を開きます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Studio が OS でプロキシ設定を検出した場合は ​<strong>[Native (ネイティブ</strong>​)]。<br>
プロキシ設定が検出されない場合は ​<strong>[Direct (直接</strong>​)]。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Proxy Entries (プロキシエントリ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このテーブルには、すべてのプロバイダーで使用可能なエントリが表示されます。最初の列のチェックボックスをオンにすると、選択したプロバイダーでそのエントリを使用できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Proxy Bypass (プロキシバイパス)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このテーブルでは、プロキシを使用してはならないホストを名前またはパターンによって指定します。ホストの一致には常に直接接続が使用されます。最初の列のチェックボックスをオンにすると、選択したプロバイダーでそのエントリを使用できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[Manual (手動)] プロバイダーでは、デフォルトで ​<code>localhost</code>​ と ​<code>127.0.0.1</code>​ がマークされています。<br>
プロキシを使用する場合、この設定を削除しないでください。削除した場合、Studio 内の埋め込み Mule Runtime がアプリケーションにアクセスできなくなります。</p>
</div></div></td>
</tr>
</tbody>
</table>