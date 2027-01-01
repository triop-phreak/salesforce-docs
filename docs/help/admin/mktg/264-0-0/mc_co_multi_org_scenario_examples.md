---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 043dbab05b8da801297a30f7b584267d49a4785188db39c700d898ad64331c6b
title: Multi-Org Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_multi_org_scenario_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_multi_org_scenario_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20f45b6c03a9f99051f77ac2b4b244041e53830c1c75fe0873bcd1c34d29a09b
description: These Marketing Cloud Connect for Marketing Cloud Engagement scenarios show guidelines for disconnecting and reconnecting multi-org accounts.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Multi-Org Examples

These Marketing Cloud Connect for Marketing Cloud Engagement scenarios show guidelines for disconnecting and reconnecting multi-org accounts.

## Multiple Business Units Connected to Multiple Orgs

![multi-org diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/mc_cross-cloud_products/images/mc_co_multiorg_diagram.png)

In this example, both business units, BU1 and BU2, belong to the same Enterprise 2.0 account. Each business unit is connected to a unique Sales or Service Cloud org, ORGA and ORGB, using connected app authentication. A user has access to the following:

- BU1 and BU2 through Engagement user account, U1.
- ORGA through Sales or Service Cloud user account, UA.
- ORGB through Sales or Service Cloud account, UB.

If BU1 and ORGA are disconnected, U1 and UA are disconnected. However, if BU2 and ORGB remain connected, and U1 remains connected to UB through BU2, then BU1, ORGA, U1, and UA can reconnect.

## Multiple Business Units Connected to a Single Org

![Scenario for multiple business units connected to a single org.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/mc_cross-cloud_products/images/mc_co_multi-org_scenarios_2.png)

In this example, both business units, BU1 and BU2, belong to the same Enterprise 2.0 account. Both business units are connected to the same Sales or Service Cloud Org, ORGA, using connected app authentication. A user, U1, has access to both business units. Because both business units are connected to ORGA, U1 must be connected to the same Sales or Service Cloud user account, UA.

If BU1 and ORGA are disconnected, U1 and UA are disconnected in BU1. U1 remains connected to UA in BU2. BU2 remains connected to ORGA. BU1, ORGA, U1, and UA can reconnect using the multi-org connection rules.

## Other Scenarios

Business units can’t be connected or disconnected independently of the parent account in non-multi-org accounts. Disconnecting the parent account disconnects all child business units and connected users.

The ability to disconnect an Engagement account from the Sales or Service Cloud account is only available for Enterprise 2.0, Core, and Lock & Publish accounts. Install Marketing Cloud Connect package version 5.493+. The Marketing Cloud Connect account must use connected app authentication.