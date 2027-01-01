---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 957c0f707859b7501747881527b9609bd344567700058899d7ce041260e4be90
title: "System Overview: Schema"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_system_overview_schema.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_system_overview_schema.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f13263430ed1e14a39c44382804d2486a96f608d95b33aa33259e6446c5e49e2
description: The Schema box in the system overview page shows usage information for custom objects, custom settings, custom metadata types, and data storage.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# System Overview: Schema

The Schema box in the system overview page shows usage information for custom objects, custom settings, custom metadata types, and data storage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Personal</strong> Edition</td></tr></tbody></table>

- Your Custom Objects + Your Custom Settings—Quantity of active custom objects and settings created by you and users in your org + objects that are part of installed packages that have the **Limits** option selected.
- Total Custom Objects + Total Custom Settings—Quantity of active and inactive objects in your org, including the objects created by you, created by users, or installed from packages. This number includes soft-deleted custom objects that are still waiting to be hard deleted. We recommend that you hard delete or erase custom objects that you no longer need.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)
    
    Tip Compare the number of custom objects and settings that you created against the total number in your org, including the ones installed from packages. These values help you understand how many custom objects you can still create or install before you reach the limit.

- Your Custom Metadata Types—The number of custom metadata types that originate from anywhere other than a certified managed package.
- Total Custom Metadata Types—The total number of custom metadata types, including those that were installed from a certified managed package.
- Custom Metadata Type Usage—Size of custom metadata type records used.
- Data Storage—Quantity of total bytes used.