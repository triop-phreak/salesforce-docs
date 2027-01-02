---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c2af369778ce56ed2fcb7239d2fcca3477ed5a324d9171ea50668e0346e4ee4a
title: LDAP Connector 3.6
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/ldap-connector/3.6/index.md
canonical_url: https://docs.mulesoft.com/jp/ldap-connector/3.6/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f1b6b9d292998c4d67454939cf55e57aced92a970c01ff850aabdb26f1c2d7be
description: MuleSoft Documentation Site
products:
  - LDAP Connector
release: "3.6"
latest: true
---
# LDAP Connector 3.6

Lightweight Directory Access Protocol (LDAP) 用 Anypoint Connector は、インターネットプロトコル (IP) ネットワーク上の分散ディレクトリ (ネットワークユーザー権限情報など) のメンテナンスとアクセスを促進するために公開されている標準です。

LDAP Connector では、SSL 経由の LDAP と TLS 経由の LDAP の両方がサポートされます。

無料で使用できるオープンソースのプロジェクトやパッケージに多くの LDAP サーバーが含まれています。LDAP サーバーのインストール、実行、設定の詳細については、このドキュメントでは説明しません。

互換性と修正された問題については、「LDAP Connector リリースノート」を参照してください。

## [](#prerequisites)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- LDAP Connector の API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下が必要です。

- LDAP v3 をサポートする OpenLDAP インスタンスにアクセスするためのログイン情報
- Anypoint Platform
- Anypoint Studio バージョン 7.0 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

LDAP Connector の一般的なユースケースを次に挙げます。

- Active Directory へのユーザーアカウントの追加
    
    ビジネスユーザーをベース識別名 (DN) で定義された Active Directory グループに追加できます。
- ユーザー属性の取得
    
    ユーザーのメールや電話番号など、ビジネスユーザーの基本属性を取得できます。

## [](#接続種別)接続種別

LDAP Connector では 3 つの接続種別がサポートされています。

- Basic (基本)
    
    通信は暗号化されません。
    
    **Note:**​ mule.security.model=fips140-2 で設定されたインスタンスで実行している場合、\[Basic (基本)\] 接続を使用しようとすると LDAP:SECURITY エラーが発生します。
- SSL
    
    通信は Secure Sockets Layer (SSL) を使用して暗号化されます。
- TLS
    
    通信は Transport Layer Security (TLS) を使用して暗号化されます。

これらの各接続種別で基本認証 (ユーザー名とパスワード) を使用できます。

接続種別および認証の設定についての詳細は、​[「Studio を使用した LDAP Connector の設定」](https://docs.mulesoft.com/jp/ldap-connector/3.6/ldap-connector-use-studio)​を参照してください。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [LDAP Connector リファレンス](https://docs.mulesoft.com/jp/ldap-connector/3.6/ldap-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)