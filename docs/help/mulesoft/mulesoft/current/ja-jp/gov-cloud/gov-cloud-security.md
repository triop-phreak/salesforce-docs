---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ebf9ee51765737a9a0d5a5f886b3b81dee63b4ba184e7b1974f424f44447dba8
title: MuleSoft Government Cloud のセキュリティ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gov-cloud/gov-cloud-security.md
canonical_url: https://docs.mulesoft.com/jp/gov-cloud/gov-cloud-security
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b2954aba4e48881eb92749d97e638d2109f8a2014e56ca26c95970b857aa2f22
description: MuleSoft Documentation Site
products:
  - Government Cloud
latest: true
---
# MuleSoft Government Cloud のセキュリティ

MuleSoft Government Cloud は FedRAMP (Federal Risk and Authorization Management Program) およびその他のセキュリティプロトコルのセキュリティ要件を満たしています。

## [](#fedramp-コンプライアンス)FedRAMP コンプライアンス

MuleSoft Government Cloud は FedRAMP のすべてのセキュリティおよびコンプライアンス標準を満たしています。FedRAMP により、米国政府が使用するクラウド製品およびサービスのセキュリティ評価、認証、継続的な監視に対する標準化された手法が提供されます。詳細は、 [「MuleSoft Government Cloud の FedRAMP 認証」](https://marketplace.fedramp.gov/#/product/mulesoft-government-cloud?sort=productName)を参照してください。

FIPS への準拠が検証されている Mule 4 Connector は Anypoint Exchange の [「Assets provided by MuleSoft (MuleSoft が提供するアセット)」](https://anypoint.mulesoft.com/exchange/?search=tag%3A%22fips-140-verified%22&type=connector&type=extension)で確認できます。

次のモジュールは FIPS に準拠しています。

- [Compression (圧縮)](https://docs.mulesoft.com/connectors/compression/compression-module)
- [Crypto](https://docs.mulesoft.com/cryptography-module/latest/)
- [Java](https://docs.mulesoft.com/connectors/java/java-module)
- [JSON](https://docs.mulesoft.com/connectors/json/json-module)
- [OAuth](https://docs.mulesoft.com/connectors/oauth/oauth-documentation)
- [OAuth2 プロバイダー](https://docs.mulesoft.com/connectors/oauth/oauth2-provider-documentation-reference)
- [スクリプティング](https://docs.mulesoft.com/connectors/scripting/scripting-module)
- [Spring](https://docs.mulesoft.com/connectors/spring/spring-module)
- [検証](https://docs.mulesoft.com/connectors/validation/validation-connector)
- [XML](https://docs.mulesoft.com/connectors/xml/xml-module)

MuleSoft Government Cloud でサポートされている FIPS 140-2 に準拠している暗号化スイートの部分的なリストは、​[「FIPS 140-2 コンプライアンスサポート」](https://docs.mulesoft.com/mule-runtime/latest/fips-140-2-compliance-support)​にあります。

第三者評価機関 (3PAO) がアメリカ国立標準技術研究所 (NIST) の 800-37 文書の指針に従ってセキュリティ評価を行っています。セキュリティ評価では、MuleSoft Government Cloud 自体、MuleSoft Government Cloud で保存、転送、処理されるデータの機密性、整合性、可用性を保護するために使用される管理、運用、技術に関するセキュリティ制御が検証されます。

MuleSoft では、FedRAMP Agency Authority to Operate (ATO) の​**「中程度影響リスク」**​レベルを獲得しています。

## [](#セキュリティプロトコル)セキュリティプロトコル

FedRAMP への準拠に加えて、MuleSoft Government Cloud は次のセキュリティプロトコルに準拠しています。

- **Federal Information Processing Standards**​ (FIPS 140-2)
    
    保管時のすべてのデータ (保存されたデータ) のハードウェアおよびソフトウェアの暗号化標準に準拠しています。
    
    FIPS に準拠するモードで実行されるように Mule Runtime Engine を設定する必要があります。​[「FIPS 140-2 コンプライアンスサポート」](https://docs.mulesoft.com/mule-runtime/latest/fips-140-2-compliance-support)​を参照してください。
- **Transport Layer Security (TLS) 1.2 暗号化**​
    
    「中間者」攻撃をブロックするために外部および内部のすべてのデータ転送に暗号化を実装しています。
- **NIST 800-53**​
    
    物理的セキュリティと論理的セキュリティを強化しています。
- **CIS ベンチマーク**​
    
    Center for Internet Security チェックリストに対応するようにインスタンスを強化しています。

## [](#ホスティングプラットフォームの保護)ホスティングプラットフォームの保護

MuleSoft Government Cloud は Amazon Web Services (AWS) の High Authorized GovCloud でホストされています。

AWS GovCloud には次の特徴があります。

- 米国国際武器取引規則 (ITAR) への準拠をサポートしています。
- IL (影響レベル) 2、4、5 で国防総省 (DoD) の仮許可を達成しています。

## [](#クラウドのセキュリティとデータ)クラウドのセキュリティとデータ

MuleSoft Government Cloud により、政府機関が機密データの操作を行うための高度なセキュア環境が提供されます。

Mule Runtime Engine では、政府データの転送は行いますが、検査や永久的な保存、または直接的な操作は行いません。政府機関はデータ、設定、労働者を常に制御できます。

## [](#サポートとメンテナンス)サポートとメンテナンス

MuleSoft では、米国在住の専用サポート担当者により、MuleSoft Government Cloud をサポートしています。MuleSoft により、MuleSoft Government Cloud で管理される政府データの機密性、整合性、可用性を保護するための継続的な監視サービスが提供されます。

MuleSoft のコンプライアンスチームと情報セキュリティチームは以下を行います。

- FedRAMP 機関と直接協力して、FedRAMP ATO 標準からの必要に応じてすべての脆弱性を解決します。
- パスワードの適用、多要素認証 (MFA)、ユーザー教育など、セキュリティに関する業界のベストプラクティスに従います。
- 運用、データセキュリティ、パスワードとログイン情報、施設とネットワークのセキュリティ、セキュアな接続に関連したセキュリティポリシーを維持します。
- セキュリティポリシーへの準拠を確認するために内部セキュリティ監査を実行します。

## [](#関連情報)関連情報

- [MuleSoft Government Cloud に含まれる機能](https://docs.mulesoft.com/jp/gov-cloud/#features-included-in-government-cloud)
- [AWS GovCloud](https://aws.amazon.com/govcloud-us/)
- [FedRAMP](https://www.fedramp.gov/)