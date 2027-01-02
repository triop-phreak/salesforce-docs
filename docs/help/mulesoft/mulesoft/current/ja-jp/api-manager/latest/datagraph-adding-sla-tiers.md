---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5e41a0a831deb6cc2a393869c4478d3055777bcd2b685b811d02472e04b04bbf
title: Anypoint DataGraph の SLA 層の追加
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/datagraph-adding-sla-tiers.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/datagraph-adding-sla-tiers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 98b3a7090c0ec092b024544ed6d080cda2b2650fc0d91d9292c37221feb13c64
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# Anypoint DataGraph の SLA 層の追加

Anypoint DataGraph インスタンスに複数の SLA 層を追加してユーザーアクセスを制御し、要求を制限します。

SLA 層を追加する手順は、次のとおりです。

1. **\[Anypoint Platform\]**​ > ​**\[API Manager\]**​ に移動します。
2. **\[DataGraph Administration (DataGraph 管理)\]**​ > ​**\[SLA Tiers (SLA 層)\]**​ をクリックします。
3. \[DataGraph SLA Tiers (DataGraph SLA 層)\] ページから、​**\[Add SLA tier (SLA 層を追加)\]**​ をクリックします。
    
    ![「Add SLA tier (SLA 層を追加)」 ウィンドウが表示されている図](/mulesoft/current/ja-jp/api-manager/latest/_images/datagraph-add-sla-tier.png)
4. **\[# of Reqs (要求数)\]**​ 項目で、クライアントが実行できる要求数 (例: `100`​) を追加します。
5. **\[Time Period (期間)\]**​ 項目で、クライアント要求の失敗を待機するタイムアウト (例: `60`​) を指定します。
6. **\[Time Unit (時間単位)\]**​ 項目で、ドロップダウンリストから時間単位 (例: `Seconds`​) を選択します。
7. コントラクトのある SLA 層を表示する場合は、​**\[Visible (参照可能)\]**​ を選択します。
8. 追加の SLA 層を作成する場合は、​**\[Add Limit (制限を追加)\]**​ をクリックします。
9. **\[Add (追加)\]**​ をクリックします。

## [](#関連情報)関連情報

- [Anypoint DataGraph の概要](https://docs.mulesoft.com/jp/datagraph/)
- [API Manager における SLA 層の概念の確認](https://docs.mulesoft.com/jp/api-manager/latest/defining-sla-tiers)