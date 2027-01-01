---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da1d08eaec5067faa849f67844b643941370617df3cfbfb59aad3b42d49524ef
title: Delete Sample Limit Rules for a Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_limits_delete_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_delete_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9be6b5bf489dbc4ade05e063e8e1ac6c5f120a1de6be8fc551ac1475a1f7e974
description: To clear all limits for an account and product, delete the product's sample limit rules. Then, you can reestablish new rules for that product.
products:
  - Life Sciences
release: "264"
---
# Delete Sample Limit Rules for a Product

To clear all limits for an account and product, delete the product's sample limit rules. Then, you can reestablish new rules for that product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d132208e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132208e66 ">To delete sample limit rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132208e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select **Sample Limits**, and then select **Sample Limit Rules**.
3. In the product hierarchy, search for products, or use the arrows to expand or collapse parent products.
4. To see a product's assigned template and sample limit rules, select the product in the hierarchy.
5. To delete sample limit rules and remove the product from the template, click **Delete**.
6. Go to the Sample Limits Job page, and then run the Delete Sample Limits job.

After you delete sample limit rules, you can apply a new template to that product and update rules if needed. Then, initialize the new sample limits for that account and product.