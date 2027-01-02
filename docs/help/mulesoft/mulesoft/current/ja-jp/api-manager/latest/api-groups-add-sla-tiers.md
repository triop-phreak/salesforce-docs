---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 87f5daa2eac89cba1e8674cf526b5d9972fbc3f3f2945deb5d200aa423441dc2
title: API グループへの SLA 層の追加
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/api-groups-add-sla-tiers.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/api-groups-add-sla-tiers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a92de7a1c537719ac373a12c88d98d23d5f7267533b6a49a6007ecb16a202d83
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# API グループへの SLA 層の追加

1 つの API グループインスタンスに複数の SLA 層を追加できます。

SLA 層を追加する手順は、次のとおりです。

1. **\[Anypoint Platform\]**​ > ​**\[API Manager\]**​ に移動します。
2. **\[API Groups (API グループ)\]**​ をクリックします。
3. **\[API Groups (API グループ)\]**​ リストを展開し、SLA 層を追加する API グループインスタンスをクリックします。
4. **\[SLA Tiers (SLA 層)\]**​ をクリックし、詳細ページで ​**\[Add SLA tier (SLA 層を追加)\]**​ をクリックします。
5. SLA 層の名前 (例: `Premium`​) を入力します。
6. 説明を入力します (省略可能)。
7. **\[Approval (承認)\]**​ メソッドとして ​**\[Manual (手動)\]**​ または ​**\[Automatic (自動)\]**​ を選択します。
8. **\[Continue (続行)\]**​ をクリックします。
9. SLA 層を API グループインスタンス内のすべての API インスタンスに適用する場合は、SLA 層の詳細ページの上部にある ​**\[Default (デフォルト)\]**​ タブをクリックします。
    
    それ以外の場合、​**\[Individual (個々)\]**​ をクリックし、API グループインスタンス内の特定の API インスタンスに適用します。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">API グループインスタンス内のその API インスタンス固有の制限を作成する場合、API インスタンスの SLA 層をコピーできます。必要に応じて、コピーした制限を変更できます。</td></tr></tbody></table>
10. **\[# of Reqs (要求数)\]**​ 項目で、許可されている要求数 (例: `100`​) を追加します。
11. **\[Time Period (期間)\]**​ 項目で、期間 (例: `60`​) を指定します。
12. **\[Time Unit (時間単位)\]**​ 項目で、ドロップダウンリストから時間単位 (例: `Second`​) を選択します。
13. コントラクトと共に SLA 層を表示する場合は、​**\[Visible (参照可能)\]**​ チェックボックスをオンにします。
14. 追加の SLA 層を作成する場合は、​**\[Add new limit (新規制限を追加)\]**​ をクリックします。
15. **\[Save (保存)\]**​ をクリックします。

## [](#関連情報)関連情報

- [API グループからの SLA 層の削除](https://docs.mulesoft.com/jp/api-manager/latest/api-groups-remove-sla-tier)
- [グループインスタンスコントラクトの管理](https://docs.mulesoft.com/jp/api-manager/latest/api-groups-manage-api-group-instance-contracts)