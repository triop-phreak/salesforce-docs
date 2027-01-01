---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b4fef975cb7b157d876809ad5d2b9a513c422ca220c7e5937195e622b437acc
title: Link Partners With Loyalty Program Membership
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_link_partner_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_link_partner_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8cc1c6450d6a95af46e64f0a7eb2f892f79076926476dc29a260403df307ec4
description: Members can link their membership with partner accounts or partner loyalty memberships to seamlessly access co-branded rewards, such as bonus rewards or free upgrades to a higher tier. The loyalty program member and partner must belong to the same loyalty program. Linking memberships provides members with additional benefits in the home loyalty program. For example, a member staying at a hotel can get a discount on a car rental of a partner brand during the stay.
products:
  - Loyalty Management
release: "264"
---
# Link Partners With Loyalty Program Membership

Members can link their membership with partner accounts or partner loyalty memberships to seamlessly access co-branded rewards, such as bonus rewards or free upgrades to a higher tier. The loyalty program member and partner must belong to the same loyalty program. Linking memberships provides members with additional benefits in the home loyalty program. For example, a member staying at a hotel can get a discount on a car rental of a partner brand during the stay.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Advanced</td></tr></tbody></table>

When partner accounts are linked, segmentation and targeting become more powerful because you can combine loyalty data with partner-specific attributes. For example, a loyalty program can target members who have linked a specific credit card type but haven't made a purchase in six months with a special promotion.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example Sarah is a frequent traveler and a member of the Coral Cloud Resorts (her home program). She also regularly uses taxi services from Ursa Major Solar Transit (the partner program). Sarah links her Coral Cloud membership with her Ursa Major account. When Sarah books a premium ride to the airport via Ursa Major, she automatically earns Coral Cloud loyalty points for the transaction. Because her memberships are linked, Coral Cloud analyzes her travel patterns to send her personalized offers for her upcoming hotel stays or bundled travel packages.

- **[Link and Unlink Partners by Using APIs](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_link_unlink_partner_using_api.htm&release=264.0.0&type=5)**  
    A loyalty program member or a customer service representative can link and unlink partners. The partner linking process begins when a customer initiates a linkage from either a partner app or the loyalty ecosystem.
- **[Link Partners by Using Loyalty Management](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_link_partner.htm&release=264.0.0&type=5)**  
    The loyalty program member and partner must belong to the same loyalty program. A loyalty program manager or a customer service representative can initiate the linking. Make sure that you initiate linking within the linkage window that the partner allows.
- **[Unlink Partners by Using Loyalty Management](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_unlink_partner.htm&release=264.0.0&type=5)**  
    Unlinking a partner marks the linkage status as Inactive and stops the cross-program benefits. When you link the same partner back, the system considers it as new linkage and creates new records.