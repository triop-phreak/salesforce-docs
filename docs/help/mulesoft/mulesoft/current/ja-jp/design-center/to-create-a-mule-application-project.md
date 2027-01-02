---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 53b9190fc7d00b894c8051792c614f6074785e997d894664281aa752020b2ea2
title: "既存の Mule アプリケーションからの Mule アプリケーションの作成の開始 (Flow Designer):page-support-status: eolScheduled"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/to-create-a-mule-application-project.md
canonical_url: https://docs.mulesoft.com/jp/design-center/to-create-a-mule-application-project
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 72dd906b198accb4c247b1b432963d58fe1338ecd5d49f0c1748d2eeda18b4d4
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# 既存の Mule アプリケーションからの Mule アプリケーションの作成の開始 (Flow Designer):page-support-status: eolScheduled

既存の Mule アプリケーションから Mule アプリケーションの作成を開始する方法は 2 つあります。

- [\[既存の Mule アプリケーションプロジェクトを複製する\]](<#既存の Mule アプリケーションプロジェクトを複製する>)
- [\[既存の Mule アプリケーションプロジェクトをインポートする\]](<#既存の Mule アプリケーションプロジェクトをインポートする>)

## [](#bookmark-a)既存のプロジェクトの複製

既存の Mule アプリケーションプロジェクトに基づいて、新しい Mule アプリケーションプロジェクトを作成できます。新しいプロジェクトには、既存のプロジェクトに含まれるほぼすべてのものが含まれ、既存のプロジェクトで定義されたカスタムデータ型やサンプルデータもすべて含まれます。

### [](#手順)手順

1. Design Center のプロジェクトのリストで既存の Mule アプリケーションプロジェクトを選択します。
2. 次のような ​**\[Clone (複製)\]**​ アイコンをクリックします。
    
    ![to create a mule application project cfeff](/mulesoft/current/ja-jp/design-center/_images/to-create-a-mule-application-project-cfeff.png)
3. 新しいプロジェクトに名前を付けます。

### [](#結果)結果

新しいプロジェクトが開きます。赤い丸は、認証情報を入力する必要があることを示します。これにより、Flow Designer は、カードで表されているシステムに接続できます。キャンバスの左側にある ​**\[Project (プロジェクト)\]**​ ペインの ​**\[Reusable Configurations (再利用可能な設定)\]**​ リストのエントリをクリックします。設定が開き、ユーザーからの情報を必要とする各項目の両側に赤い境界線が表示されます。

このような項目を見つけるもう 1 つの方法は、Flow Designer 画面の右下隅にある ​**\[Problems (問題)\]**​ タブをクリックして ​**\[Problems (問題)\]**​ ペインを開くことです。ペインでエントリをクリックすると、それに対応する項目が表示されます。

### [](#次のステップ)次のステップ

必須情報を入力したら、アプリケーションを自由に変更して他の Mule アプリケーションと同様に開発することができます。

## [](#bookmark-b)既存のプロジェクトのインポート

**\[Download source (ソースをダウンロード)\]**​ オプションを使用して Flow Designer からエクスポートした Mule アプリケーションプロジェクトをインポートできます。この機能は 2 つの異なるシナリオをサポートします。

- 同じ組織内の異なる環境からエクスポートされたプロジェクトのインポート
- 異なる組織の環境からエクスポートされたプロジェクトのインポート

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-important" title="Important"></i>
</td>
<td class="content">
<div class="paragraph">
<p>エクスポートされたプロジェクトには、プロジェクトが元の場所でリンクされていた項目は含まれません。	インポートされたプロジェクトには、プロジェクトが元の場所で含めたドライバーや他のライブラリは含まれません。インポートしたプロジェクトに、ライブラリを必要とするコネクタが含まれる場合には、これらのコネクタを開いて必要なライブラリをセットアップする必要があります。</p>
</div>
<div class="paragraph">
<p>たとえば、プロジェクトに Database Connector が含まれる場合、そのコネクタ用のデータベースドライバーは、エクスポートされたプロジェクトには含まれません。プロジェクトをインポートしたら、Database Connector を開き、データベースドライバーの場所に移動して、ドライバーを選択してください。	また、インポートしたプロジェクトに Database Connector が含まれる場合、そのコネクタ用のデータベースドライバーはプロジェクトには含まれません。Database Connector を開いてドライバーをセットアップする必要があります。</p>
</div>
</td>
</tr>
</tbody></table>

### [](#手順-2)手順

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-important" title="Important"></i>
</td>
<td class="content">
<div class="paragraph">
<p>プロジェクトを JAR ファイルからインポートするには、アカウントに Mule アプリケーションを作成する権限が必要です。この権限を持っていない場合、jar ファイルをインポートするオプションが ​<strong>[Import from File (ファイルからインポート)]</strong>​ ダイアログに表示されません。</p>
</div>
</td>
</tr>
</tbody></table>

1. Design Center の ​**\[Projects (プロジェクト)\]**​ ページで ​**\[Create new (新規作成)\]**​ ボタンをクリックし、​**\[Import from File (ファイルからインポート)\]**​ をクリックします。
2. インポートするプロジェクトに付ける名前を指定します。
3. **\[Choose file (ファイルを選択)\]**​ をクリックしてから、プロジェクトが含まれる JAR ファイルのファイルシステムを参照します。
4. **\[Import and Create project (プロジェクトをインポートして作成)\]**​ をクリックします。

### [](#結果-2)結果

新しいプロジェクトが開きます。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>プロジェクトで参照されているコネクタ、コンポーネント、またはモジュールがカスタム開発されたもので、インポート先の環境には存在しない場合は、次のようなメッセージが表示されてインポートが失敗します。</p>
</div>
<div class="literalblock">
<div class="content">
<pre>Unable to resolve dependency 2bacbe78-4300-965a-39fce81ee15d:mule-plugin-americanflights:jar:mule-plugin:1.0.0
Where
2bacbe78-4300-965a-39fce81ee15d is the Maven groupI for the artifact
Mule-plugin-americanflights is the Maven artifact ID
jar is the type of the Maven artifact
mule-plugin is the classifier of the Maven artifact
1.0.0 is the version of the Maven artifact.</pre>
</div>
</div>
<div class="paragraph">
<p>このようなエラーが発生した場合は、アセットのオーナーに ​<a href="https://docs.mulesoft.com/jp/exchange/to-publish-assets-maven" class="xref page">Maven を使用して Exchange にパブリッシュするように</a>​依頼してください。</p>
</div>
</td>
</tr>
</tbody></table>

### [](#次のステップ-2)次のステップ

アプリケーションを自由に変更して他の Mule アプリケーションと同様に開発できます。