---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72eb3ea3b4eec5347907621b6f1fe6a0f1131cb6916ce3bb42d19f93f0f3648f
title: Editions and Permissions for Penny Perfect Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ppp_editions_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ppp_editions_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c76be346cdf210e20de281b917fdf5bba70091756017deec2d619135773d5ddb
description: Confirm the editions, add-on licenses, and organization-level permissions required before you configure or use Penny Perfect Pricing.
products:
  - Manufacturing
release: "264"
---
# Editions and Permissions for Penny Perfect Pricing

Confirm the editions, add-on licenses, and organization-level permissions required before you configure or use Penny Perfect Pricing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions in Manufacturing Cloud, Automotive Cloud, and Consumer Goods Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.ppp_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Confirm the editions, add-on licenses, and organization-level permissions required before you configure or use Penny Perfect Pricing.">required add-ons</a>.</td></tr></tbody></table>

Penny Perfect Pricing is available in Manufacturing Cloud, Automotive Cloud, and Consumer Goods Cloud.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-penny_perfect_pricing-264-0-0-production-enus/405f89f1-1dac-4672-9eac-ab700b9a1408/images/icon_note.png)

Note If you use Penny Perfect Pricing in the Consumer Goods Cloud managed package, where pricing objects use the `cgcloud__` namespace, see [Prerequisites for Penny Perfect Pricing](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_enable_advanced_pricing.htm&language=en_US).

- **[Verify Required Add-Ons](https://help.salesforce.com/s/articleView?id=xcloud.ppp_verify_addons.htm&release=264.0.0&type=5)**  
    Ensure that the required add-on licenses are active in your Salesforce organization.
- **[Assign Permission Set Licenses for Penny Perfect Pricing](https://help.salesforce.com/s/articleView?id=xcloud.ppp_assign_psl.htm&release=264.0.0&type=5)**  
    Assign permission set licenses (PSLs) to administrators and sales representatives so they can configure and use pricing features.
- **[Verify Permission Set Licenses](https://help.salesforce.com/s/articleView?id=xcloud.ppp_verify_psl.htm&release=264.0.0&type=5)**  
    Confirm that your organization has the required system-level license definitions provisioned.
- **[Enable Required Features for Penny Perfect Pricing](https://help.salesforce.com/s/articleView?id=xcloud.ppp_enable_features.htm&release=264.0.0&type=5)**  
    Enable mandatory underlying features across your Salesforce org.
- **[Verify the Data Processing Engine](https://help.salesforce.com/s/articleView?id=xcloud.ppp_verify_dpe.htm&release=264.0.0&type=5)**  
    Penny Perfect Pricing uses the Data Processing Engine (DPE) to consolidate large volumes of ERP pricing conditions into optimized lookup tables.
- **[Assign Standard Permission Sets](https://help.salesforce.com/s/articleView?id=xcloud.ppp_assign_perm_sets.htm&release=264.0.0&type=5)**  
    Assign the standard permission sets that ship with Penny Perfect Pricing to grant administrators and sales users access to pricing tasks — you don't need to build these from scratch.