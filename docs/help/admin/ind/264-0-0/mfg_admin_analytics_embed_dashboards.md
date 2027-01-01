---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4f64a831dc1cd8b09db61833c91fbd35e65308d72ca33021cea0895b62d3f7e
title: Embed Analytics for Manufacturing Dashboards in Lightning Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_admin_analytics_embed_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_admin_analytics_embed_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d2182cc7afeef95bc74f9428ca65a55addfa8bde74794f3e68d162b57435a30
description: The Analytics for Manufacturing app includes dashboards you can embed and access in Lightning Experience pages.
products:
  - Manufacturing
release: "264"
---
# Embed Analytics for Manufacturing Dashboards in Lightning Pages

The Analytics for Manufacturing app includes dashboards you can embed and access in Lightning Experience pages.

For general instructions, see [Embed Dashboards in Lightning Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_lightning.htm&type=5&language=en_US). You can embed the Manufacturing Home, Manufacturing Agreement Performance, and Manufacturing Product Performance dashboards on any manufacturing page without setting up filters. We recommend that you set the dashboards’ height to 450 pixels.

These examples use dashboards from the Analytics for Manufacturing app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note When setting up filters, make sure that the dataset name in the filter string is the same as the dataset name in your app.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example

Embed the Sales Agreement Revenue Realization dashboard on a Sales Agreement page. Set the dashboard height to 120 pixels and use the following string in the Filter String box:

```
{"datasets":{"MFG_SalesAgreementProductSchedule":[{"fields":["SalesAgreementProduct.SalesAgreementId"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example

Embed the Sales Agreement Product and Pricing dashboard on a Sales Agreement page. Set the dashboard height to 400 pixels and use the following string in the Filter String box:

```
{"datasets":{"MFG_SalesAgreementProductSchedule":[{"fields":["SalesAgreementProduct.SalesAgreementId"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example

Embed the Embedded Operational Insights on Account dashboard on an Account page. Set the dashboard height to 800 pixels and use the following string in the Filter String box:

```
{"datasets":{"RebateProgramMemberMaster":[{"fields":["Account.Name"],"filter":{"operator":"in","values":["$Name"]},"locked":null,"hidden":null}]}}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example

Embed the Order Rebates Embedded dashboard on an Orders page. Set the dashboard height to 520 pixels and use the following string in the Filter String box:

```
{"datasets":{"OrderMaster":[{"fields":["OrderId"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}],"RebateProgramMemberMaster":[{"fields":["Account.Id"],"filter":{"operator":"in","values":["$AccountId"]},"locked":null,"hidden":null}]}}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example

Embed the Sales Agreement Rebates Embedded dashboard on a Sales Agreement page. Set the dashboard height to 980 pixels and use the following string in the Filter String box:

```
{"datasets":{"MFG_SalesAgreement":[{"fields":["Id"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}],"MFG_SalesAgreementProductSchedule":[{"fields":["SalesAgreementProduct.SalesAgreementId"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example

Embed the Rebate Program Embedded dashboard on a Rebate Program page. Set the dashboard height to 800 pixels and use the following string in the Filter String box:

```
{"datasets":{"RebatePayoutPeriodMaster":[{"fields":["RebateProgramId"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}],"ProgramRebateTypePayoutSourceMaster":[{"fields":["RebateType.RebateProgramId"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}],"ProgramRebateTypeMaster":[{"fields":["RebateProgramId"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}],"RebateProgramMemberMaster":[{"fields":["RebateProgram.Id"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example

Embed the Target Attainment dashboard on an Account Manager Targets page. Set the dashboard height to 280 pixels and use the following string in the Filter String box:

```
{"datasets":{"MFG_AccountManagerPeriodicTargetDistribution":[{"fields":["AcctMgrTargetId"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example

Embed the Team Performance dashboard on an Account Manager Targets page. Set the dashboard height to 420 pixels and use the following string in the Filter String box:

```
{"datasets":{"MFG_AccountManagerPeriodicTargetDistribution":[{"fields":["AcctMgrTargetId"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}
```