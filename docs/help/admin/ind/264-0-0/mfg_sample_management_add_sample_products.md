---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45037dc33e8169bc26b5bddb6b213fe7fb5c6de2b602241eb7efe508dbd8494c
title: Add Sample Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sample_management_add_sample_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_add_sample_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44da9281837d436950f6ccb50cd4f9342134f42d86f00eb13ee659962719345c
description: After creating the sample request, add the sample items that are needed.
products:
  - Manufacturing
release: "264"
---
# Add Sample Products

After creating the sample request, add the sample items that are needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87183e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87183e69 ">To add sample products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87183e69 ">Manufacturing Sample Management User</td>

          </tr>
        </tbody>
      </table>

1. Open a Sample Request record.
2. On the Sample Request Items related list of the Related tab, click **Add Products**.
    
    The Add Products page appears where you can see a list of products that can be added to the sample requests. You can only see active products configured with the "Sample" specification type.
3. Select the required product and click **Next**.
    
    Once you save the sample request item, the selected product or custom specification cannot be changed.
4. Enter the required quantity.
5. Set Pricing (Optional):
    1. If the sample is free, leave the price fields as blank.
    2. If the sample is billable, you need to select the price book in the sample request. The sales price will be populated from the list price corresponding to the price book and sample product. Note: If a cost book entry is used, the Sample Request's Requested Date must fall within that cost book entry's effective date range.
6. Click **Save** to add the products to the sample request.

![Add Sample Products](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_add_sample_products.jpg)