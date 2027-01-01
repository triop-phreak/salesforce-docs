---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc37b46508f714fde50c85485465168489df93f0fe6fbe036aa1f36e140cda8a
title: Assign Permission Set Licenses for Penny Perfect Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ppp_assign_psl.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ppp_assign_psl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 026c684a7f8510a6e395db87db5bc08dd8fe30dab14a8f425fdb3fa3e6d8f725
description: Assign permission set licenses (PSLs) to administrators and sales representatives so they can configure and use pricing features.
products:
  - Manufacturing
release: "264"
---
# Assign Permission Set Licenses for Penny Perfect Pricing

Assign permission set licenses (PSLs) to administrators and sales representatives so they can configure and use pricing features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions in Manufacturing Cloud, Automotive Cloud, and Consumer Goods Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.ppp_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Confirm the editions, add-on licenses, and organization-level permissions required before you configure or use Penny Perfect Pricing.">required add-ons</a>.</td></tr></tbody></table>

1. From **Setup**, enter Users in the **Quick Find** box, and then select **Users**.
2. Select the user you want to assign licenses to.
3. In the **Permission Set License Assignments** related list, click **Edit Assignments**.
4. Confirm or assign the following license, based on user role:
    1. **For Administrators:** Advanced Pricing for your cloud (Advanced Pricing for Manufacturing, Advanced Pricing for Automotive, or Advanced Pricing for Consumer Goods), Salesforce Pricing Design Time, Salesforce Pricing Run Time, Actionable Segmentation Engagement, Query for Datapipelines User, Data Processing Engine Psl
    2. **For Sales Users:** Advanced Pricing for your cloud (Advanced Pricing for Manufacturing, Advanced Pricing for Automotive, or Advanced Pricing for Consumer Goods), Salesforce Pricing Run Time, Actionable Segmentation Engagement, Query for Datapipelines User
5. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-penny_perfect_pricing-264-0-0-production-enus/405f89f1-1dac-4672-9eac-ab700b9a1408/images/icon_note.png)

Note Your cloud's Foundation add-on (Manufacturing Foundation Add-On, Automotive Foundation Add-On, or Penny-Perfect Pricing Add-On) entitles your org to the matching Advanced Pricing license for your cloud, and the Core Pricing Design Time add-on entitles your org to the Salesforce Pricing Design Time license — each add-on grants one of these licenses, not both. This entitlement makes the license available in your org; you still must manually assign it to each user, as described in the steps above.