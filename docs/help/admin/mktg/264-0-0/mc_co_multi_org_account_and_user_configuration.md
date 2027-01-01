---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89aae4c3f82f3b7291a38ea0f96d4511c556be6872236cc6b88278de6b99e56f
title: Multi-Org Account and User Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_multi_org_account_and_user_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_multi_org_account_and_user_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dcfbeb0e3eccd59dc3c4042c8f58a89042650243aa97c8fb5e8e8f334478410
description: Through Marketing Cloud Connect for Marketing Cloud Engagement, multi-org supports connections for one Engagement business unit to one Sales or Service Cloud org. Multi-org also supports many Engagement business units to one Sales or Service Cloud org. Multi-org doesn’t support connections for a single business unit to multiple Sales or Service Cloud orgs, or business units of multiple Enterprise 2.0 accounts to the same org. Multi-org supports various user mappings based on these business unit configurations.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Multi-Org Account and User Configuration

Through Marketing Cloud Connect for Marketing Cloud Engagement, multi-org supports connections for one Engagement business unit to one Sales or Service Cloud org. Multi-org also supports many Engagement business units to one Sales or Service Cloud org. Multi-org doesn’t support connections for a single business unit to multiple Sales or Service Cloud orgs, or business units of multiple Enterprise 2.0 accounts to the same org. Multi-org supports various user mappings based on these business unit configurations.

![Supported and not supported configurations](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/mc_cross-cloud_products/images/mc_co_multi-org_configuration_example1.png)

## Multi-Org User Configurations

A single Engagement user can access multiple Engagement business units. Business unit access determines the ability to access multiple orgs.

![Marketing Cloud Connect user access to multiple business units](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/mc_cross-cloud_products/images/mc_co_multi-org_configuration_example2.png)

- You can’t map a single Engagement user to more than one Sales or Service Cloud user within one org. In this example, U1 is mapped to UA and can’t be mapped to any other user in the same org, shown by broken line 1.
- You can’t map an Engagement user to a Sales or Service Cloud user if that org is connected to a business unit that the Engagement user can’t access. In this example, U2 doesn’t have access to BU2, so U2 can’t map to UC, shown by broken line 2.
- You can map users to multiple orgs through multiple business units. However, users can access only the org that is connected to the business unit that the user is logged in to. In this example, U1 can access BU1 and BU2, but can’t map to UC while logged in to BU1, shown by broken line 3. U1 must log in to BU2 to connect to UC.
- An unconnected Engagement user accesses Engagement only. In this example, U3 can’t access Sales or Service Cloud orgs.

![Unconnected user can't access Salesforce orgs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/mc_cross-cloud_products/images/mc_co_multi-org_configuration_example3.png)

- You can map an Engagement user to the same Sales or Service Cloud user if the Engagement user can access multiple connected business units. In this example, user U1 accesses multiple business units in the same Enterprise 2.0 account. These business units are connected to the same Sales or Service Cloud org. U1 can connect to the same Sales or Service Cloud user UA through either business unit.
- You can’t map multiple Engagement users to the same Sales or Service Cloud user. In this example, U2 is connected to UB, so U3 and U4 can’t connect to UB.