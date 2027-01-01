---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 100c088c4d831614f45aaa61a9e65326a0c0885dfe417e152903209b125d8370
title: Add Benefits to the Benefit Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_a_loyalty_benefit.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_a_loyalty_benefit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24fe9c6902e7639237b300cb0217fa8668432f0749daf1d91a87def47dfab150
description: Add benefits within the Benefit Type.
products:
  - Loyalty Management
release: "264"
---
# Add Benefits to the Benefit Type

Add benefits within the Benefit Type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

1. In the Loyalty Programs tab, open a Benefit Type record.
2. On the Related tab, click **Benefits**.
3. Click **New**.
4. Enter a name and description for the benefit.
5. Enter the Priority Sequence for the benefit.
    
    Priority Sequence is used to rank the benefits within a Benefit Type. If there’s a conflict, the benefit with the higher Priority Sequence is assigned.
6. If there’s a value associated with the benefit, enter a value.
    
    For example, you can provide value of the weight for a baggage allowance or discount percentage, if there’s discounts.
7. Select a unit of measure associated with the value, such as Percentage or Kilograms.
8. Select **Active**.
9. Save your changes.