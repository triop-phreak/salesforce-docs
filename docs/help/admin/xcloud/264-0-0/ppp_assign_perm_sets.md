---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb43eaf09d17658920807ee90687830b3b5f37a3f84bd99c549fe46ec50b68e7
title: Assign Standard Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ppp_assign_perm_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ppp_assign_perm_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c882763c7e3ab9de56ada2f04025a3efe2bff88fcd5367b68fa87c62daca67cd
description: Assign the standard permission sets that ship with Penny Perfect Pricing to grant administrators and sales users access to pricing tasks — you don't need to build these from scratch.
products:
  - Manufacturing
release: "264"
---
# Assign Standard Permission Sets

Assign the standard permission sets that ship with Penny Perfect Pricing to grant administrators and sales users access to pricing tasks — you don't need to build these from scratch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions in Manufacturing Cloud, Automotive Cloud, and Consumer Goods Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.ppp_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Confirm the editions, add-on licenses, and organization-level permissions required before you configure or use Penny Perfect Pricing.">required add-ons</a>.</td></tr></tbody></table>

1. From **Setup**, enter Permission Sets in the **Quick Find** box, and then select **Permission Sets**.
2. Assign the following standard permission sets based on user role:
    
     
    | User Role | Standard Permission Sets to Assign |
    | --- | --- |
    | Administrators | Salesforce Pricing Admin • Salesforce Pricing Design Time User • Advanced Pricing for your cloud |
    | Sales Users | Salesforce Pricing Run Time User |
3. Click **Save** and assign these permission sets to the appropriate users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-penny_perfect_pricing-264-0-0-production-enus/405f89f1-1dac-4672-9eac-ab700b9a1408/images/icon_note.png)

Note For task-specific permissions beyond this org-level setup, see the User Permissions Needed table at the start of each topic in this guide.