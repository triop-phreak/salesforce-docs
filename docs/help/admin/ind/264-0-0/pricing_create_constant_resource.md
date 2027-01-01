---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1293976466f31fee4a2957b58b9f47076c0c3fed7ec512b10dd89766472e23fa
title: Create Constant Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_create_constant_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_create_constant_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1df01ec71257e7feb3375793c1ffd9b395e80de4fc3827de40e049bde0dc8fe
description: If your variables lack context tags, create a constant resource to serve as a placeholder for fixed values in your pricing procedures. Constants are used for inputs, outputs, and other values passed from a pricing element.
products:
  - Revenue Cloud
release: "264"
---
# Create Constant Resources

If your variables lack context tags, create a constant resource to serve as a placeholder for fixed values in your pricing procedures. Constants are used for inputs, outputs, and other values passed from a pricing element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Salesforce Pricing only supports the creation and use of constant resources.

For example, create a constant for the VolumeBasedAdjustment input variable.

1. Create a pricing procedure.
2. On the the Pricing Procedure builder canvas, click ![Elements icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_elements_icon.png).
3. On the Resource Manager panel, click **Add Resource**.
4. Specify the resource type, name, data type, and default values.
    
    When naming constants, use unique identifiers and avoid reserved keywords such as `Currency`, `Number`, or `Text`.
5. Save your changes.