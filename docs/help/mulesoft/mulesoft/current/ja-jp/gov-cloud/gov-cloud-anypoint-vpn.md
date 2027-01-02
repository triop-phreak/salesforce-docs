---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b5811dd2c7b72aa8ee4435b5982c1593284bdfee18c0983591495c3a2351dc18
title: Anypoint VPN 設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gov-cloud/gov-cloud-anypoint-vpn.md
canonical_url: https://docs.mulesoft.com/jp/gov-cloud/gov-cloud-anypoint-vpn
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b4042f66014cce863964b0474ee9659e3b521199a548d09917a93b19862f19c0
description: MuleSoft Documentation Site
products:
  - Government Cloud
latest: true
---
# Anypoint VPN 設定

[Anypoint VPN](https://docs.mulesoft.com/cloudhub/vpn-about)​ を使用して、Virtual Private Cloud (VPC) 内の MuleSoft Government Cloud デプロイメント環境と自分のオンプレミスネットワーク間の安全な接続を作成します。 必要であれば、サイト間で複数の VPN を作成できます。

## [](#government-cloud-ipsec-設定)Government Cloud IPsec 設定

Government Cloud 環境では、Anypoint VPN では次の IPsec 設定がサポートされます。

- IKE バージョン 1
- IKE バージョン 2 はルートベース VPN のみ
- CBC と GCM の AES 128 または 256 ビット暗号化
- SHA-2 (256、384、512) ハッシュ
- Diffie-Hellman フェーズ 1 グループ 14 ～ 21
- Diffie-Hellman フェーズ 2 グループ 14 ～ 21
- IKEv1 のタイムアウト
    
    - IKE (フェーズ 1) 有効期間: 28800 秒 (8 時間)
    - IPsec (フェーズ 2) 有効期間: 3600 秒 (1 時間)
- IKEv2 のタイムアウト
    
    - IKE (フェーズ 1) 有効期間: 28000 秒 (7 時間 50 分)
    - IPsec (フェーズ 2) 有効期間: 3000 秒 (50 分)

## [](#関連情報)関連情報

- [Anypoint VPN](https://docs.mulesoft.com/cloudhub/vpn-about)