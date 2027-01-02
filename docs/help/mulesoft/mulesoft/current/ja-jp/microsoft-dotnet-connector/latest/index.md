---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6c08baacc3e2a090f868eaba6da8c1e8cc22140128c03a2e7787aaa0ae175d01
title: Microsoft .NET Connector 3.1
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/microsoft-dotnet-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/microsoft-dotnet-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9a3c44fded5f2d6154d917f0cc15706651a58390428a17b41d0ab7eb1e8b0342
description: MuleSoft Documentation Site
products:
  - Microsoft .NET Connector
release: "3.1"
latest: true
---
# Microsoft .NET Connector 3.1

Microsoft .NET 用 Anypoint Connector (Microsoft .NET Connector) を使用すると、Mule アプリケーションでネイティブの .NET コードを実行できます。Microsoft .NET Connector には、Windows マシンでのみ使用可能な .NET CLR との連動関係があります。

このコネクタは、Java ネイティブインターフェース (JNI) を使用して .NET コードを実行します。JNI は Java 仮想マシン (JVM) と、ホストのオペレーティングシステムで実行されるネイティブアプリケーションとの間の高速プロセス間通信を可能にします。

このコネクタは ​**Execute**​ という 1 つの操作をサポートします。この操作を使用すると、ユーザーは実行するクラスやメソッドを選択し、そのメソッドに対応する引数を渡すことができます。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>このコネクタでは、スタンドアロンデプロイメントのみがサポートされます。このコネクタでは、CloudHub または Runtime Fabric デプロイメントはサポートされません。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- .NET API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成する前に、以下にアクセスできる必要があります。

- .NET の対象リソース
- Anypoint Studio バージョン 4.1.1 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

このコネクタの一般的なユースケースを次に挙げます。

- 既存のバイナリアセンブリ (DLL) でコードを変更せずに実行する
- インテグレーションアプリケーションの機能を拡張する新しい .NET コードを開発する

例については、​[「例」](https://docs.mulesoft.com/jp/microsoft-dotnet-connector/latest/microsoft-dotnet-connector-examples)​を参照してください。

## [](#対象者)対象者

- 新規ユーザー: 以下を参照
    
    - Mule アプリケーションを作成するための​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/jp/microsoft-dotnet-connector/latest/microsoft-dotnet-connector-studio)
    - [「例」](https://docs.mulesoft.com/jp/microsoft-dotnet-connector/latest/microsoft-dotnet-connector-examples)​には、コネクタのユースケースが 1 つ以上用意されています。
- 高度なユーザー: 以下を参照
    
    - [XML と Maven のサポート](https://docs.mulesoft.com/jp/microsoft-dotnet-connector/latest/microsoft-dotnet-connector-xml-maven)
    - [「例」](https://docs.mulesoft.com/jp/microsoft-dotnet-connector/latest/microsoft-dotnet-connector-examples)​には、コネクタのユースケースが 1 つ以上用意されています。

## [](#次のステップ)次のステップ

前提条件を満たし、サンプルを試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/microsoft-dotnet-connector/latest/microsoft-dotnet-connector-studio)​ で独自のアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)