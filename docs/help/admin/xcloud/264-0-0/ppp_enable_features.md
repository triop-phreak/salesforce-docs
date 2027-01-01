---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31fee3ea7e879a0559c135cc5915ec6834915cf4942fa4bf2218fcb32a75a0f2
title: Enable Required Features for Penny Perfect Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ppp_enable_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ppp_enable_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc7102be3aad3b68094814a5fff7405712f8f257d66b7a2759870c7749b7ca05
description: Enable mandatory underlying features across your Salesforce org.
products:
  - Manufacturing
release: "264"
---
# Enable Required Features for Penny Perfect Pricing

Enable mandatory underlying features across your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions in Manufacturing Cloud, Automotive Cloud, and Consumer Goods Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.ppp_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Confirm the editions, add-on licenses, and organization-level permissions required before you configure or use Penny Perfect Pricing.">required add-ons</a>.</td></tr></tbody></table>

1. Enable Context Definitions.
    1. From **Setup**, in the **Quick Find** box, enter **Context Service Settings**, and then select **Context Service Settings**.
    2. Turn on **Context Definitions**.
2. Enable Salesforce Pricing.
    1. From **Setup**, enter Salesforce Pricing Setup in the **Quick Find** box, and then select **Salesforce Pricing Setup**.
    2. Turn on **Enable Salesforce Pricing**, and click **Save**.
3. Enable Advanced Pricing.
    1. From **Setup**, enter Feature Settings in the **Quick Find** box, and select your cloud's node, then **Advanced Pricing**.
    2. Turn on **Enabled**, and click **Save**.