---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8eaf9608267a753d240253cc827829112d83272fac406ce89f4e506999d9db9f
title: Verify Required Add-Ons
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ppp_verify_addons.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ppp_verify_addons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f54101a573cf0401b32e7f23a5bc4d2c04d8232bbb551b0e935a5fc875aaf3fa
description: Ensure that the required add-on licenses are active in your Salesforce organization.
products:
  - Manufacturing
release: "264"
---
# Verify Required Add-Ons

Ensure that the required add-on licenses are active in your Salesforce organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions in Manufacturing Cloud, Automotive Cloud, and Consumer Goods Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.ppp_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Confirm the editions, add-on licenses, and organization-level permissions required before you configure or use Penny Perfect Pricing.">required add-ons</a>.</td></tr></tbody></table>

1. From **Setup**, in the **Quick Find** box, enter **Company Information**, and then select **Company Information**.
2. In the **Add-On Licenses** related list, verify that the following add-ons are enabled:
    
    - **Core Pricing Design Time Add-On**
    - **Core Pricing Run Time Add-On**
    - **Core Pricing Monthly Per Unit Entitlement**
    - **Manufacturing Foundation Add-On**, **Automotive Foundation Add-On**, or **Penny-Perfect Pricing Add-On** — whichever matches your installed cloud
    - **Industries Sales Excellence Add-On**
    - **Data Pipelines Add-On**
    - **Data Processing Engine**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-penny_perfect_pricing-264-0-0-production-enus/405f89f1-1dac-4672-9eac-ab700b9a1408/images/icon_note.png)

Note If any of these add-ons are missing from your org, contact your Salesforce Account Executive.