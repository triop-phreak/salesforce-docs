---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0088e4dc439f16d7d637cce41e6cc8d6f90a780f54985783196252cc23bb6e5f
title: Microsoft Dynamics 365 Connector 2.6
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/microsoft-dynamics-365-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/microsoft-dynamics-365-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 60642a3e92fc57278744d8974f2172fd9580321bd61953e512edf942a2dc4a94
description: MuleSoft Documentation Site
products:
  - Microsoft Dynamics 365 Connector
release: "2.6"
latest: true
---
# Microsoft Dynamics 365 Connector 2.6

Microsoft Dynamics 365 用 Anypoint Connector (Microsoft Dynamics 365 Connector) を使用すると、Microsoft Dynamics 365 Cloud API とのインテグレーションが可能になります。

このコネクタでは、次の操作を実行できます。

- サーバーアクセスの承認または承認の取り消しを行う
- エンティティを作成、更新、削除する
- 単一エンティティの取得または複数エンティティのクエリを行う
- エンティティの関連付けまたは関連付けの解除を行う
- アクションを実行する

リリースノート: [Microsoft Dynamics 365 Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/microsoft-dynamics-365-connector-release-notes-mule-4)​  
Exchange: [Microsoft Dynamics 365 Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-microsoft-dynamics365-connector/)

## [](#始める前に)始める前に

アプリケーションを作成する前に、Microsoft Dynamics 365 の対象リソースおよび Anypoint Platform へのアクセス権を持っている必要があります。Anypoint Studio を使用して Mule アプリケーションを作成する方法を理解しておく必要もあります。

Microsoft Azure Active Directory ポータル (portal.azure.com) にログインして、アプリケーションのクライアント ID とシークレットを取得します。

開始前:

Microsoft Dynamics 365 インスタンスへのアクセス権が必要です。Azure Active Directory がアプリケーションへのアクセスを可能にする ID プロバイダーになります。

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Microsoft Dynamics 365 Connector の一般的なユースケースを次に挙げます。

- **エンティティ管理**
    
    エンティティを作成、取得、更新、削除します。
    
    - 属性を使用して取引先を作成し、取引先を取引先責任者に関連付ける
    - 空の取引先責任者エンティティを作成する
    - 空の商談エンティティを作成する
    - 1 つのバッチ要求で同じ種別のエンティティを複数作成する
    - 種別でエンティティを削除する
    - ID に基づいてキーの関連付けを解除する
    - 種別でエンティティを取得する
    - URL 要求を使用して複数のエンティティを取得する
    - DataSense クエリ言語を使用して複数のエンティティを取得する
    - 属性を使用して取引先を更新する
    - 1 つのバッチ要求で同じ種別のエンティティを複数更新する
- **自動化されたビジネスプロセス**
    
    営業、マーケティング、ソーシャルメディア、およびカスタマーサービス部門間のビジネスプロセスをシームレスなコミュニケーションで自動化し、企業全体が常につながっているようにします。
- **データ同期**
    
    データの移行、ソーシャルデータの同期、リードと取引先責任者データの共有を行います。

これらのユースケースの例については、​[「Microsoft Dynamics 365 Connector の例」](https://docs.mulesoft.com/jp/microsoft-dynamics-365-connector/latest/microsoft-dynamics-365-connector-examples)​を参照してください。

## [](#対象者)対象者

- 新規ユーザー: 以下を参照
    
    - Mule アプリケーションを作成するための​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/jp/microsoft-dynamics-365-connector/latest/microsoft-dynamics-365-connector-studio)
    - [「例」](https://docs.mulesoft.com/jp/microsoft-dynamics-365-connector/latest/microsoft-dynamics-365-connector-examples)​には、コネクタのユースケースの例が用意されています。
- 高度なユーザー: 以下を参照
    
    - [XML と Maven のサポート](https://docs.mulesoft.com/jp/microsoft-dynamics-365-connector/latest/microsoft-dynamics-365-connector-xml-maven)
    - [「例」](https://docs.mulesoft.com/jp/microsoft-dynamics-365-connector/latest/microsoft-dynamics-365-connector-examples)​には、コネクタのユースケースの例が用意されています。

## [](#認証種別)認証種別

Microsoft Dynamics 365 Connector では、次の認証種別が使用されます。

- **接続**​ (OAuth 2.0)
    
    認証とトークンアクセスを管理するサーバーに接続します。
- **OAuth 2.0 クライアントログイン情報**
    
    クライアント ID とクライアントシークレットを使用してサーバーへの接続を認証します。
- **OAuth 2.0 のユーザー名とパスワード**
    
    ユーザー名とパスワードを使用してサーバーへの接続を認証します。

## [](#用語)用語

アクション

データの変更など副次的な影響を可能にする操作。非確定的な動作を回避するためにさらなる構成はできません。

復号型

一連のプロパティからなるキーのない構造化型。複合型は一般に、モデルエンティティのプロパティ値、あるいは操作のパラメーターや戻り値として使用されます。

Entities (エンティティ)

エンティティ種別 (account、opportunity など) のインスタンス。

エンティティセット

エンティティのコレクション (たとえば、account は account エンティティを含むエンティティセットです)。エンティティのキーでエンティティセット内のエンティティを一意に識別します。

エンティティ種別

キーのある構造化型。エンティティ種別は、エンティティのプロパティとリレーションを定義し、1 つの継承によって他のエンティティ種別から派生させることができます。

列挙型または Enum 型

基本的な整数値を定数とするプリミティブ型。

関数

副作用を発生させず、他の検索条件操作、関数、またはアクションなどと組み合わせて使用できる操作。

## [](#exchange-のテンプレートと例の使用)Exchange のテンプレートと例の使用

[Anypoint Exchange](https://www.mulesoft.com/exchange/)​ は、アプリケーションのスタートポイントとして使用できるテンプレートと、完全なソリューションを具体的に示した例を提供しています。

## [](#次のステップ)次のステップ

前提条件を満たし、テンプレートおよび例を試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/microsoft-dynamics-365-connector/latest/microsoft-dynamics-365-connector-studio)​ でアプリケーションを作成できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)