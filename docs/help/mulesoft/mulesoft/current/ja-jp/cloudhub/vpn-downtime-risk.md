---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1451a861232cdee4a4762cbbf79e55ab32e393a56de3c3970ef5498a87f0e2b8
title: Anypoint VPN のダウンタイムリスク
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub/vpn-downtime-risk.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub/vpn-downtime-risk
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a62d236def960919d621005d5f7fe29e0a803cda3a59099a4eff43ef631c9a96
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
# Anypoint VPN のダウンタイムリスク

Mulesoft にプロビジョニングされたすべての VPN には、VPN トンネルの状態に応じて関連付けられたリスクがあります。

ダウンタイムリスクが高い VPN の場合は、​[高可用性 VPN](https://docs.mulesoft.com/jp/cloudhub/vpn-high-availability)​ソリューションをデプロイして AWS で配信される自動更新に関連付けられたダウンタイムを回避してください。詳細は、​[「Anypoint VPN のメンテナンス」](https://docs.mulesoft.com/jp/cloudhub/vpn-maintenance)​を参照してください。

## [](#ダウンタイムリスクの種類)ダウンタイムリスクの種類

VPN ダウンタイムリスクはアップ状態のトンネルの数に応じて異なります。

ダウンタイムリスクには次の 3 種類があります。

- UNAVAILABLE (使用不可)
- LOW (低)
- HIGH (高)

VPN の両方のトンネルがダウンしている場合、VPN を通過するデータがないため、VPN ダウンタイムリスクは ​**\[UNAVAILABLE (使用不可)\]**​ になります。

VPN にアップ状態のトンネルが 1 つあり、もう 1 つのトンネルがダウンしている場合、VPN のダウンタイムリスクは ​**\[HIGH (高)\]**​ になります。

VPN の両方のトンネルがアップ状態の場合、VPN のダウンタイムリスクは ​**\[LOW (低)\]**​ になります。

## [](#anypoint-platform-で-vpn-のリスクを確認する)Anypoint Platform で VPN のリスクを確認する

Anypoint Platform で VPN に関連付けられたダウンタイムリスクを確認できます。

VPN のダウンタイムリスクを確認する手順は、次のとおりです。

1. Anypoint Platform にサインインします。
2. Runtime Manager に移動します。
3. **\[VPNs (VPN)\]**​ タブを開きます。
4. VPN の ​**\[Downtime Risk (ダウンタイムリスク)\]**​ 列を確認します。

![VPN のダウンタイムリスクの UI](/mulesoft/current/ja-jp/cloudhub/_images/vpn-downtime-risk.png)

## [](#関連情報)関連情報

- [Anypoint VPN 高可用性](https://docs.mulesoft.com/jp/cloudhub/vpn-high-availability)
- [Anypoint VPN のメンテナンス](https://docs.mulesoft.com/jp/cloudhub/vpn-maintenance)
- [Using Redundant Site-to-Site VPN Connections to Provide Failover (冗長性のあるサイト間 VPN 接続を使用したフェールオーバーの実現)](https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-redundant-connection.html)