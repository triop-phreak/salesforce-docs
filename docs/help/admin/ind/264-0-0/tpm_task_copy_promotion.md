---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aaf81405227bdb33327c9b152a9a11a9d7ff222631ce29db641ae15cb0c32258
title: Copy a Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_copy_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_copy_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fd557f54a88402e4a238c6f45f8edbdfe37a05442d1c60ad01a7260a048341b
description: Copy an existing promotion to quickly create a new one, carrying over the components defined in the promotion hierarchy, such as manually adjusted period data.
products:
  - Consumer Goods
release: "264"
---
# Copy a Promotion

Copy an existing promotion to quickly create a new one, carrying over the components defined in the promotion hierarchy, such as manually adjusted period data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

When you define a promotion hierarchy, select the components that are transferred to a child promotion when a promotion is copied.

In the promotion hierarchy, if you selected Manual Inputs as one of the components to be copied, then any manually adjusted data for periods, such as weeks, months, and quarters, gets copied to the new promotion.

1. From the App Launcher, find and select **Advanced Promotions**.
2. Select a promotion, and then click **Copy**.
3. Enter the required information.
    
    The fields that the page shows depend on how your Salesforce admin has configured the Copy Promotions workflow.
4. Save your changes. To know more about customizing the Copy Promotion workflow, see [Customize Copy Promotion Workflow](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/new_promotion_wizard_default.htm)