---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cd830dabc7ec04483435aab97dd1e8fc164bf37b87ab5b1f5ece9ae44ad4d205
title: API グループの SLA 層
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/api-groups-sla-tiers.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/api-groups-sla-tiers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d25ed398a68e8bb72d37fc9bf2a7ebb20010535c36249fe9133c108110ebcf09
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# API グループの SLA 層

グループ管理者は、API グループインスタンスのサービスレベル契約 (SLA) 層を指定して、アプリケーション (ユーザー) が API グループの API に対して行うことができる要求の数を制限できます。SLA を使用すると、API グループインスタンスを保護し、API へのネットワークトラフィックを管理できます。

SLA 層の定義では、API グループインスタンスへのアクセスに承認が必要かどうかも決定します。要求に対して手動承認または自動承認を設定できます。

## [](#sla-種別)SLA 種別

SLA 層には 2 つの種別があります。

- [デフォルトの SLA](#default_SLAs)​
- [個別の SLA](#individual_SLAs)

## [](#default_SLAs)デフォルトの SLA

デフォルトの制限は、すべての API インスタンスに適用されます。つまり、同じ SLA 制限がその API グループのすべての API インスタンスに適用されます。

新しい API インスタンスを API グループインスタンスに追加すると、グループ管理者によって個別の API SLA 層も設定されている場合以外は、グループインスタンスレベルで設定されたデフォルトの制限 SLA が適用されます。

## [](#individual_SLAs)個別の SLA

グループ管理者は、API グループインスタンス内の API インスタンスに対して個別の制限を定義できます。API グループインスタンスレベルでデフォルトの SLA 制限を設定し、API インスタンスレベルで個別の SLA 制限を設定した場合、個別の SLA がデフォルトの制限より優先されます。

個別の SLA が設定されていない場合、デフォルトの SLA 制限がその API インスタンスに適用されます。

レート制限ポリシーが API インスタンスに適用されている場合、グループ管理者は、基盤となる API インスタンスで新しい SLA を履行できるかどうかを判断する必要があります。

## [](#手動承認と自動承認)手動承認と自動承認

SLA 層の自動承認を設定すると、その層が適用される API インスタンスに対して行われた要求は自動的に承認されます。この場合、コンシューマーは API グループインスタンスをすぐに使用できます。

手動承認は、手動承認フロー経由で転送されます。API グループのオーナーは、コンシューマーの要求を手動で承認する必要があります。

## [](#階層化された-sla)階層化された SLA

API グループでは、複数の SLA 制限がサポートされています。1 つの SLA 層に複数のスループット制限を設定できます。​`Premium`​ という名前の 1 つの SLA 層では、要求を 100 件/秒および 10,000/日に制限できます。

この戦略を使用すると、​`Premium`​ 層に登録されているアプリケーションの要求が 100 件/秒の制限を超えなくなります。これにより、アプリケーションによって API が殺到されなくなり、登録済みアプリケーションの想定要求数が 10,000 件/日になります。

## [](#関連情報)関連情報

- [API グループ](https://docs.mulesoft.com/jp/api-manager/latest/api-groups-landing-page)
- [API グループへの SLA 層の追加](https://docs.mulesoft.com/jp/api-manager/latest/api-groups-add-sla-tiers)
- [API グループからの SLA 層の削除](https://docs.mulesoft.com/jp/api-manager/latest/api-groups-remove-sla-tier)
- [グループインスタンスコントラクトの管理](https://docs.mulesoft.com/jp/api-manager/latest/api-groups-manage-api-group-instance-contracts)