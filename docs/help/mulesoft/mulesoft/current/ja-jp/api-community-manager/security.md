---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1ad0b7f2dd083aa8d6e375b3e05dabcfa04cf2c4b04c7a624dd7f75dda35247f
title: セキュリティ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-community-manager/security.md
canonical_url: https://docs.mulesoft.com/jp/api-community-manager/security
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 29ddfabc4bc5ab3a59b3614a49a8198b55b5d8a0ccd48cda259a5d4b92a74e87
description: MuleSoft Documentation Site
products:
  - API コミュニティマネージャー
latest: true
---
# セキュリティ

Anypoint API コミュニティマネージャーは、Salesforce や Anypoint Platform と同じセキュアハードウェア、バックアップシステム、災害復旧システム、事業継続システムを使用します。

API コミュニティマネージャーは Anypoint Platform の一部であり、API コミュニティマネージャーポータルの各メンバーユーザーは Anypoint Platform の ID を持ちます。この ID は、API コミュニティマネージャーアカウントとしても使用されます。

API コミュニティマネージャーと関連システム (Salesforce や Anypoint Exchange など) とのすべての接続は、トランスポート層セキュリティ (TLS) で暗号化されます。

初期設定において、Anypoint Platform と Salesforce の両方のシステムとの接続にサードパーティのシングルサインオン (SSO) プロバイダー (Okta など) を使用するように API コミュニティマネージャーを設定できます。

Anypoint アクセス管理では、MuleSoft の 1 つのシングルサインオン (SSO) の ​[ID 管理](https://docs.mulesoft.com/jp/access-management/external-identity)​を設定し、​[LDAP](https://docs.mulesoft.com/jp/access-management/ldap-configuration-index)​ や他の標準がサポートされます。

Anypoint API Manager では、API にセキュリティの​[ポリシー](https://docs.mulesoft.com/jp/mule-gateway/policies-included-overview)​を適用し、​[OAuth 2.0](https://docs.mulesoft.com/jp/api-manager/latest/mule-oauth-provider-landing-page)​ や他の標準がサポートされます。

セキュリティの脆弱性を発見した場合は、 [「How to Report Vulnerabilities or Security Issues on Mule Products (Mule 製品の脆弱性またはセキュリティの問題を報告する方法)」](https://help.mulesoft.com/s/article/How-to-Report-Vulnerabilities-or-Security-Issues-on-Mule-Products)​の手順に従って、脆弱性を再現するための詳細な手順を含むレポートを [security@salesforce.com](mailto:security@salesforce.com) に送信してください。

## [](#関連情報)関連情報

- [Salesforce Security](https://trust.salesforce.com/en/security/)