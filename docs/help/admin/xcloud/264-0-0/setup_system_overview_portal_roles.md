---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 357c6f1a49690cf021c8c33e72b2ccd7d4c1efda284a88423fb5b63a95434a39
title: "System Overview: Portal Roles"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_system_overview_portal_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_system_overview_portal_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2c409d727ebe7f05643776fd14024efc6f59bc651c5d811e0edcf4c48961554
description: The Portal Roles box in the system overview page shows the usage data and limit for total partner portal, Customer Portal, and Communities roles. The system overview page displays a message when your org reaches 95% of its allotted portal roles.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# System Overview: Portal Roles

The Portal Roles box in the system overview page shows the usage data and limit for total partner portal, Customer Portal, and Communities roles. The system overview page displays a message when your org reaches 95% of its allotted portal roles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The default number of roles used in an org’s portals or communities is 50,000. This limit includes roles associated with all of the org’s customer portals, partner portals, or communities. To prevent unnecessary growth of this number, we recommend reviewing and reducing the number of roles. If you’re expecting a high-volume of users, we recommend that you enable account role optimization (ARO). It works by delaying the account role creation process until there’s a second user and roles become necessary to support sharing data between them. You can also delete unused roles.

Contact customer support to increase your number of roles. If you require 100,000 roles or more, contact your Salesforce account representative.