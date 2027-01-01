---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 344d5664926698c2d558b74dbc30794d559f214d41fa3d1ca817649711eb0b12
title: Manage Custom Setting for Penny Perfect Pricing V2 Batch
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_custom_setting_enhanced_pricing_worker.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_custom_setting_enhanced_pricing_worker.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74aa3084cae8b2ba4233d1ea906515b7d790a87d131e3716c0763396f89a0b00
description: Consumer Goods Cloud by default runs the enhanced version of the Penny Perfect Pricing batch. The custom setting is created and enabled to run the Pricing Perfect Pricing V2 as part of the demo data upload using static resources while installing the Consumer Goods Cloud managed package. If you’re a customer using Consumer Goods Cloud managed package before Spring ’25, to use Penny Perfect Pricing (V2), manually create the CGCloudServiceComplexPricing custom setting.
products:
  - Consumer Goods
release: "264"
---
# Manage Custom Setting for Penny Perfect Pricing V2 Batch

Consumer Goods Cloud by default runs the enhanced version of the Penny Perfect Pricing batch. The custom setting is created and enabled to run the Pricing Perfect Pricing V2 as part of the demo data upload using static resources while installing the Consumer Goods Cloud managed package. If you’re a customer using Consumer Goods Cloud managed package before Spring ’25, to use Penny Perfect Pricing (V2), manually create the CGCloudServiceComplexPricing custom setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55804e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55804e65 ">To create a custom setting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55804e65 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Custom Settings**.
2. Find System Setting, and then click **Manage**.
3. To add a setting, click **New**.
4. For the Name field, enter CGCloudServiceComplexPricing.
5. You can leave the Value field as blank.
6. Save your changes.
    
    The `CGCloudServiceComplexPricing` setting is shown in the list of system settings.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important Penny Perfect Pricing V1 batch process is retiring in Winter ’26. See [Penny Perfect Pricing V1 is Retired](https://help.salesforce.com/s/articleView?id=release-notes.rn_retail_ppp_v1_retire.htm&release=258&type=5&language=en_US).