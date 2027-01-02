---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c020ed3fbbb656e1a0826decf25ad619337b5f57ec588a601334fd3522622b77
title: Scripting Module のバージョン 2.1 へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/scripting-module/latest/scripting-module-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/scripting-module/latest/scripting-module-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b2cb4598787c4316a77941f32211203b84832bfbc881c82e03280bcda515f72b
description: MuleSoft Documentation Site
products:
  - Scripting Module
release: "2.1"
latest: true
---
# Scripting Module のバージョン 2.1 へのアップグレードおよび移行

Scripting Module 用 Anypoint Connector (Scripting Module) をバージョン 2.0.0 にアップグレードします。

## [](#サポートされているアップグレードパス)サポートされているアップグレードパス

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">開始バージョン</th>
<th class="tableblock halign-left valign-top">終了バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1.1.7</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.0.0</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

このリリースには、次の変更が含まれています。

- Scripting Module ではデフォルトのスクリプティングエンジンが提供されなくなったため、次のいずれかのアクションを実行します。
    
    - **\[Configure…​ (設定…​)\]**​ ボタンを使用して、目的のエンジンをインストールします。
    - 目的のエンジンは、アプリケーションの ​`pom.xml`​ ファイルで指定します。
- ペイロードや変数で提供されるすべてのデータストリームに対して、新しいカーソルを開かなくても済むように、カーソルオブジェクトが自動的に開いてバインドします。  
    Scripting Module で指定されている ​`openCursor()`​ は、スクリプト実行後に閉じます。

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、復元する必要がある場合に備えて、ファイル、データ、および設定のバックアップを作成する必要があります。

## [](#アップグレード手順)アップグレード手順

以下の手順でアップグレードを実行します。

1. Anypoint Studio で、Mule プロジェクトを作成します。
2. **\[Mule Palette (Mule パレット)\]**​ で、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に「​`scripting module`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、​`Scripting module`​ を選択して ​**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. Mule プロジェクトファイルで ​`mule-scripting-module`​ 連動関係のバージョンが ​`2.0.0`​ であることを確認します。

Studio はコネクタバージョンを自動的にアップグレードします。

## [](#アップグレード後の手順)アップグレード後の手順

コネクタの最新バージョンをインストールしたら、​`jsr-223`​ 準拠スクリプティングエンジンを追加します。

1. Anypoint Studio でアプリケーションの ​**\[Execute\]**​ タブ操作に移動します。
2. 次の 2 つのオプションのどちらかを使用して ​`jsr-223`​ 準拠エンジンをインストールして設定します。  
    
    - **\[Required Libraries (必須のライブラリ)\]**​ セクションで ​**\[Configure…​ (設定…​)\]**​ をクリックし、次のオプションのいずれかを選択してエンジンを検索およびインストールします。  
        
        - Add recommended libraries (推奨されるライブラリを追加)  
            推奨される Groovy エンジンをインストールします。このオプションは、Groovy をインストールしていない場合にのみ表示されます。
        - Use local file (ローカルファイルを使用)  
            ローカルファイルで必要なエンジンライブラリを探してインストールします。
        - Maven の連動関係を追加する  
            エンジンの連動関係を探してインストールします。
    - `pom.xml`​ ファイルで、次の両方のセクションにエンジンを手動で追加します。
        
        - `<configuration>`​ セクションの ​`<sharedLibraries>`​ タグ
        - `<dependencies>`​ セクションの ​`<dependency>`​ タグ

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Java 17 以降、JavaScript コードの実行には GraalVm エンジンが必要です。このエンジンを使用するには、次のライブラリ連動関係を ​<code>pom.xml</code>​ ファイルに追加します。<br></td></tr></tbody></table>

```xml
<sharedLibrary>
    <groupId>org.graalvm.js</groupId>
    <artifactId>js</artifactId>
</sharedLibrary>
<sharedLibrary>
    <groupId>org.graalvm.js</groupId>
    <artifactId>js-scriptengine</artifactId>
</sharedLibrary>
```

1. **\[Execute\]**​ タブの ​**\[General (一般)\]**​ セクションで、更新ボタンをクリックして操作のエンジン値のリストを更新します。
2. **\[Engine (エンジン)\]**​ で、インストールされているエンジンを選択します。

### [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、アップグレードを確認します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトファイルに問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#トラブルシューティング)トラブルシューティング

- エンジン名の矛盾  
    Studio の設定タブと \[Configuration XML (設定 XML)\] タブのエンジン名が異なる場合は、以前の Scripting Module のバージョンと異なるエンジン名が表示されます。これは、エンジンの開発会社がエンジン名と言語名の両方に ID を定義して提供しているためです。例:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">エンジン名</th>
<th class="tableblock halign-left valign-top">Studio 設定</th>
<th class="tableblock halign-left valign-top">Configuration XML (設定 XML)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Jython</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Jython</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Python</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Groovy</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Groovy Scripting Engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Groovy</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Nashorn (JavaScript)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Oracle Nashorn</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ECMASCript</p>
</div></div></td>
</tr>
</tbody>
</table>

- Jython エンジン  
    スタンドアロンバージョンではない Jython エンジンを Scripting Module v2.0 で使用すると、アプリケーションは失敗します。以前の Scripting Module バージョンは、スタンドアロンバージョンではない Jython エンジンでも機能していました。Scripting Module v2.0 では ​`jython-standalone`​ バージョンを使用してください。詳細は、​[「Scripting Module XML と Maven のサポート」](https://docs.mulesoft.com/jp/scripting-module/latest/scripting-module-xml-maven)​を参照してください。
- Oracle Nashorn エンジン  
    Oracle Nashorn (ECMASCript) エンジンをインストールまたは設定していないのに、Studio の設定タブに Oracle Nashorn エンジンが利用可能なオプションとして表示される場合は、以前にいずれかの JVM (Java Virtual Machine) バージョンでこのエンジンをインとして使用していたことを意味します。

### [](#アップグレードの取り消し)アップグレードの取り消し

前のバージョンの Scripting Module に戻す必要がある場合は、Anypoint Studio に移動して以下を実行します。

1. プロジェクトの ​`pom.xml`​ ファイルで ​`mule-scripting-module`​ 連動関係バージョン ​`2.0.0`​ を以前のバージョンに戻し、使用しているエンジン連動関係を ​`<dependencies>`​ セクションから削除します。
2. **\[Execute\]**​ タブに戻り、​**\[Engine (エンジン)\]**​ セクションでいずれかのデフォルトエンジンを選択します。
3. **\[Configuration XML (設定 XML)\]**​ タブで、選択済みのエンジン名も変更されていることを確認します。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)