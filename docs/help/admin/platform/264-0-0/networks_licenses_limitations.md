---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a0b0f59b3262a3ead2e29bc3b919cf621df2a35e35df5cc302f3d2577a8b03a
title: Experience Cloud License Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_licenses_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_licenses_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8f9f77099b92947bda66a468886dd37bb71c037096a0652a999488af25a195f
description: Here are a few limitations related to communities licenses, used in Experience Cloud.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Experience Cloud License Limitations

Here are a few limitations related to communities licenses, used in Experience Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- There are different requirements for username uniqueness depending on the type of license your community is using. Customer Community, Customer Community Plus, and External Identity licenses require unique usernames within the Salesforce org that an Experience Cloud site belongs to. Employee Community licenses require unique usernames across all Salesforce orgs that the user belongs to.
- A user with a Partner Community license must be associated with a business account that is enabled as a partner account. Partner users can’t be associated with person accounts.
    
    A user with a Partner Community license doesn’t necessarily require a username that’s unique across all of Salesforce. You can opt to restrict this uniqueness requirement to only one org. To configure this setting, check out [Considerations When Creating Partner Users](https://help.salesforce.com/s/articleView?id=platform.exp_cloud_partner_create_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when you create partner users.").
- Users with community and portal licenses can't create or update email templates.
- Customer Community licenses support sharing sets, but not sharing rules. And currently, sharing sets don’t support objects that are associated with multiple other objects of the same type. To use such features, your community members must have the Customer Community Plus or Partner Community license. With that said, sharing sets support the Contacts to Multiple Accounts feature by using the **RelatedAccount** value in the sharing-set configuration.
- Customer users with the following licenses can’t update case statuses in communities built on the Salesforce Tabs + Visualforce template on desktop browsers.
    - Customer Community
    - High Volume Portal User
    - Customer Portal
- Users with the Partner Community license can’t access the Quotes tab in Experience Cloud sites using the Salesforce Tabs + Visualforce template. They can view, modify, and update quotes according to their permissions from other locations in the UI, such as from opportunities.
- The Enable notifications for sites permission is read-only and can’t be changed for Partner Community profiles.