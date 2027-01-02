---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2e4aa855b0752c299cd2a584ae581f06b1fc171ed71d15d82212ca944f4f0eac
title: ポータルの切断
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-experience-hub/disconnecting-the-portal.md
canonical_url: https://docs.mulesoft.com/jp/api-experience-hub/disconnecting-the-portal
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 80ef4c7b1f83e0da70969629c3f4164d8ee53209846bf04ffdd1f819b18f5a9e
description: MuleSoft Documentation Site
products:
  - API Experience Hub
latest: true
---
# ポータルの切断

Anypoint は 1 つの Salesforce 組織のみに接続でき、その組織用に 1 つの API Portal のみを作成できます。ポータルが不要になった場合や、同じ Salesforce 組織を使用して新しいポータルを作成する場合、ポータル管理者はポータルを切断できます。

API Portal を切断すると、API Experience Hub データベースからアーティファクトが削除され、Anypoint が Salesforce 組織からリンク解除されるため、別の API Portal を作成できるようになります。

新しい API Portal を作成するには、Salesforce 組織から現在の API Portal を切断する必要があります。このプロセスにより、Salesforce 組織から Anypoint が切断されます。その後、Anypoint アカウントを新しい Salesforce 組織にリンクできます。

切断する手順は、次のとおりです。

1. **\[Manage your API Portal (API Portal を管理)\]**​ ページで、​**\[Settings (設定)\]**​ をクリックします。
2. **\[Disconnect Salesforce Org (Salesforce 組織を切断)\]**​ をクリックします。
3. 切断するには、メッセージで ​**\[Disconnect Salesforce Org (Salesforce 組織を切断)\]**​ をクリックします。

## [](#関連情報)関連情報

- [Salesforce への接続](https://docs.mulesoft.com/jp/api-experience-hub/connecting-to-salesforce)