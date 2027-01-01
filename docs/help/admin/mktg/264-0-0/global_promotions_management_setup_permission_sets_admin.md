---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff0fb012608234d56e0b140253c760344657526951c09ecc2f5bae0df5b466a3
title: Assign Permissions to System Admins for Global Promotions Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_permission_sets_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_permission_sets_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16e5ce31815a379d6d533ff5c737cb3e6750c3d75cdedfd48582b6ddfe307ed4
description: Assign admins the permission sets they require to extend the mappings of the context definition that comes with Global Promotions Management.
products:
  - Marketing
release: "264"
---
# Assign Permissions to System Admins for Global Promotions Management

Assign admins the permission sets they require to extend the mappings of the context definition that comes with Global Promotions Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

Here are the permission sets that admins need:

  
| Name | Use | Business Requirement |
| --- | --- | --- |
| Context Service Admin | Provides admins access to create and manage all context service objects and context definitions. | Admins can edit the standard CartDetailGetEligiblePromotion context definition to include mappings for custom promotion fields. |
| Data Cloud Architect | Provides access to set up Data Cloud. | Set up Data 360 to turn on the flow of promotion data from objects. |