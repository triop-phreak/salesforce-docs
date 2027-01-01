---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce1dcf0ba523b395fc799db794abb120592e4f2a9bc34bd6c1a7c42dc815a754
title: Verify Permission Set Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ppp_verify_psl.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ppp_verify_psl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 881f157f5e239a026897ff025520c885114444af0f5ddd3d851da3f371e3a868
description: Confirm that your organization has the required system-level license definitions provisioned.
products:
  - Manufacturing
release: "264"
---
# Verify Permission Set Licenses

Confirm that your organization has the required system-level license definitions provisioned.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions in Manufacturing Cloud, Automotive Cloud, and Consumer Goods Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.ppp_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Confirm the editions, add-on licenses, and organization-level permissions required before you configure or use Penny Perfect Pricing.">required add-ons</a>.</td></tr></tbody></table>

1. From **Setup**, in the **Quick Find** box, enter **Company Information**, and then select **Company Information**.
2. Review the **Permission Set Licenses** section and confirm the presence of:
    
    - Advanced Pricing for your cloud (Advanced Pricing for Manufacturing, Advanced Pricing for Automotive, or Advanced Pricing for Consumer Goods — included with your cloud's Foundation Add-On)
    - Data Processing Engine Psl

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-penny_perfect_pricing-264-0-0-production-enus/405f89f1-1dac-4672-9eac-ab700b9a1408/images/icon_note.png)

Note Procedure Plan access isn't controlled by a Permission Set License. It's governed by a separate org-level permission, granted through the Procedure Plan Framework feature access definition, rather than something you'll find listed in this Permission Set Licenses section.