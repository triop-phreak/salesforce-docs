---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e260533208ec87cc2db5ee7014814c03441d4bbd8be221582ea65978c70ab60
title: Configure Default Pricing Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_configure_default_pricing_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_default_pricing_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4eb8847debb372b315c92f6406b876a1bd0ba56791e6e9405fded65af89dd864
description: Set the default pricing procedure that determines how products are priced when your field reps build a quote, either org-wide or for a specific profile.
products:
  - Life Sciences
release: "264"
---
# Configure Default Pricing Procedure

Set the default pricing procedure that determines how products are priced when your field reps build a quote, either org-wide or for a specific profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24384e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24384e66 ">To configure the default pricing procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24384e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, select **Admin Console**.
2. Select **Orders Management**.
3. Select the **Quotes and Pricing settings** tab.
4. Select whether you want the settings to be applicable to the entire org or to a specific profile.
5. From the Transaction Configuration section, select the default pricing procedure.
6. To skip tax calculation, from the Quote Settings tab, select **TPT for LSC4CE Mobile** as the transaction processing type.
    
    Use the Transaction Processing Type shipped with the solution or create one. To create a Transaction Processing Type, see [TransactionProcessingType](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/tooling_api_objects_transactionprocessingtype.htm).
7. Save your changes.