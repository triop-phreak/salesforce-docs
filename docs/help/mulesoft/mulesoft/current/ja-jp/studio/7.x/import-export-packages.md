---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 36180f2f9ba6f0d9aa40a97a3fbffc497f01f29d2726b0a0615123ea3e5c686d
title: プロジェクトのインポートおよびエクスポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/import-export-packages.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/import-export-packages
source_site: docs.mulesoft.com
content_type: documentation
content_hash: da891731feec2b37230a89898e1ff8b7d0e70da0523f3fca2094b6b18127fa53
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# プロジェクトのインポートおよびエクスポート

Anypoint Studio では、プロジェクトまたはさまざまなプロジェクト要素のインポートおよびエクスポート機能がサポートされます。  
このドキュメントでは、Studio プロジェクトに関する情報のインポートまたはエクスポート手順の概要について説明します。

Studio は Eclipse に基づきます。そのため、インポート/エクスポートオプションの中には Mule プロジェクト用に調整されていないプロジェクトや、使用することをお勧めできないプロジェクトをインポートまたはエクスポートする方法があることに注意してください。

## [](#studio-へのプロジェクトのインポート)Studio へのプロジェクトのインポート

Studio は 2 つのインポートオプションを提供します。

![import export packages ad8ef](/mulesoft/current/ja-jp/studio/7.x/_images/import-export-packages-ad8ef.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">オプション</th>
<th class="tableblock halign-left valign-top">アクション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Packaged Mule Application (.jar) (パッケージ化された Mule アプリケーション (.jar))</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Mule プロジェクトを含む ​<code>.jar</code>​ ファイルをインポートします。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Anypoint Studio Project from File System (Anypoint Studio プロジェクトをファイルシステムから)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>フォルダーとそのコンテンツを新しい Mule プロジェクトとしてインポートします。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#mule-アプリケーションのインポート-デプロイ可能なアーカイブ)Mule アプリケーションのインポート (デプロイ可能なアーカイブ)

1. **\[File (ファイル)\]**​ メニューから ​**\[Import (インポート)\]**​ を選択します。
2. インポートウィザードで、Mule フォルダーをクリックして展開し、​**\[Packaged Mule Application (.jar) (パッケージ化された Mule アプリケーション (.jar))\]**​ を選択して、​**\[Next (次へ)\]**​ をクリックします。
3. **\[File (ファイル)\]**​ 項目で、省略記号 (\[…​\]) ボタンをクリックし、ローカルドライブを調べます。次に、インポートする Mule デプロイ可能アーカイブファイル (つまり、​`.jar`​ ファイル) を選択します。  
    必要に応じて、プロジェクトの名前を変更できます。
4. **\[Finish (完了)\]**​ をクリックします。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Studio 7.1.x 以前のバージョンの Studio 7 で開発されたプロジェクトをインポートすると、Studio は ​<strong>[Update your Workspace (ワークスペースを更新)]</strong>​ するように促します。<br>詳細は、​<a href="https://docs.mulesoft.com/jp/studio/7.x/update-workspace" class="xref page">「ワークスペースの更新」</a>​を参照してください。</td></tr></tbody></table>

### [](#mule-アプリケーションのインポート-プロジェクトをファイルシステムから)Mule アプリケーションのインポート (プロジェクトをファイルシステムから)

1. **\[File (ファイル)\]**​ メニューから ​**\[Import (インポート)\]**​ を選択します。
2. インポートウィザードで、Mule フォルダーをクリックして展開し、​**\[Anypoint Studio Project from File System (Anypoint Studio プロジェクトをファイルシステムから)\]**​ を選択して、​**\[Next (次へ)\]**​ をクリックします。
3. **\[Project Root (プロジェクトルート)\]**​ 項目で、省略記号 (\[…​\]) ボタンをクリックし、ローカルドライブを調べて、インポートする Mule プロジェクトのルートフォルダーを選択します。  
    必要に応じて、プロジェクトの名前を変更し、プロジェクトを実行する別のランタイムバージョンを選択できます。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Studio に他の埋め込みランタイムバージョンをインストールしている場合、別のランタイムバージョンを選択できます。<br>Studio に他のバージョンのランタイムをインストールする方法についての詳細は、​<a href="https://docs.mulesoft.com/jp/studio/7.x/studio-update-sites" class="xref page">「Anypoint Studio 更新サイト」</a>​の​<em>「Anypoint Studio 用 Mule Runtime 更新サイト」</em>​を参照してください。</td></tr></tbody></table>

## [](#export-project-studio)Studio からのプロジェクトのエクスポート

Studio では、プロジェクトを Mule デプロイ可能ファイルとしてパッケージ化し、エクスポートできます。

![import export packages a1b21](/mulesoft/current/ja-jp/studio/7.x/_images/import-export-packages-a1b21.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">オプション</th>
<th class="tableblock halign-left valign-top">アクション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Anypoint Studio Project to Mule Deployable Archive (includes Studio metadata) (Anypoint Studio プロジェクトを Mule デプロイ可能アーカイブへ (Studio メタデータを含む))</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule プロジェクトを ​<code>.jar</code>​ デプロイ可能ファイルにエクスポートします。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#デプロイ可能-mule-アプリケーションへの-studio-プロジェクトのエクスポート)デプロイ可能 Mule アプリケーションへの Studio プロジェクトのエクスポート

1. **\[File (ファイル)\]**​ メニューから ​**\[Export (エクスポート)\]**​ を選択します。
2. インポートウィザードで、Mule フォルダーをクリックして展開し、​**\[Anypoint Studio Project to Mule Deployable Archive (includes Studio metadata) (Anypoint Studio プロジェクトを Mule デプロイ可能アーカイブへ (Studio メタデータを含む))\]**​ を選択して、​**\[Next (次へ)\]**​ をクリックします。
3. エクスポートするプロジェクトを選択し、​**\[Next (次へ)\]**​ をクリックします。
4. **\[JAR file (JAR ファイル)\]**​ メニューで、省略記号 (\[…​\]) ボタンをクリックし、ローカルドライブを調べて、デプロイ可能 JAR ファイルのエクスポート先のフォルダーを選択します。  
    また、​**\[Attach Project Sources (プロジェクトソースを添付)\]**​ を選択すると、デプロイ可能ファイルをオープン Mule プロジェクトとしてワークスペースに再インポートするために Studio で必要とされるメタデータを含めることができます。
    
    パッケージ化された JAR ファイルをもう一度 Studio ワークスペースにインポートできるようにするには、​**\[Attach Project Sources (プロジェクトソースを添付)\]**​ を選択したままにしておく必要があります。これは、Mule Maven プラグインを使用してパッケージ化するときに ​`-DattachMuleSources`​ フラグを使用することと同じです。詳細は、Mule Maven プラグインドキュメントの​[「Create an Application Package to Import into Anypoint Studio (Anypoint Studio にインポートするためのアプリケーションパッケージの作成)」](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept#create-an-application-package-to-import-into-anypoint-studio)​を参照してください。

### [](#共有可能軽量パッケージへの-studio-プロジェクトのエクスポート)共有可能軽量パッケージへの Studio プロジェクトのエクスポート

1. **\[File (ファイル)\]**​ メニューから ​**\[Export (エクスポート)\]**​ を選択します。
2. インポートウィザードで、Mule フォルダーをクリックして展開し、​**\[Anypoint Studio Project to Mule Deployable Archive (includes Studio metadata) (Anypoint Studio プロジェクトを Mule デプロイ可能アーカイブへ (Studio メタデータを含む))\]**​ を選択して、​**\[Next (次へ)\]**​ をクリックします。
3. エクスポートするプロジェクトを選択し、​**\[Next (次へ)\]**​ をクリックします。
4. **\[JAR file (JAR ファイル)\]**​ メニューで、省略記号 (\[…​\]) ボタンをクリックし、ローカルドライブを調べて、JAR デプロイ可能ファイルのエクスポート先のフォルダーを選択します。
5. **\[Include Project Modules and Dependencies (プロジェクトモジュールと連動関係を含める)\]**​ をオフにします。  
    このオプションを指定することで、Mule Runtime Engine で Mule アプリケーションを実行するために必要な実際のモジュールと外部連動関係のバンドルがスキップされ、Mule アプリケーションの ​`pom.xml`​ ファイルで指定された連動関係を含まない軽量 JAR ファイルパッケージが作成されます。
    
    生成された JAR ファイルは、機能するデプロイ可能なアーカイブではなく、Mule Runtime Engine にデプロイできませんが、Mule アプリケーションを構成するソースファイルのみをアーカイブすることができます。これは、Mule Maven プラグインを使用してパッケージ化するときに ​`-lightWeightPackage`​ を使用するのと同じであり、プロジェクトのすべての連動関係への参照のみが保持されるため、プロジェクトを他の Studio インストールに配信する場合に役立ちます。軽量パッケージを Studio にインポートすると、すべての連動関係が自動的にダウンロードされます。詳細は、Mule Maven プラグインドキュメントの​[「Create a Lightweight Package (軽量パッケージの作成)」](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept#create-a-lightweight-package)​を参照してください。

## [](#関連情報)関連情報

- [Exchange からの Mule プロジェクトのインポート](https://docs.mulesoft.com/jp/studio/7.x/import-project-exchange)