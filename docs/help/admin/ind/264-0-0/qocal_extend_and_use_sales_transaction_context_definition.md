---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23755d99482cea8565eea39e5ef17ba4a44eb4fa4f8d196bf84ea6cdda8acd4d
title: Extend the Sales Transaction Context Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_extend_and_use_sales_transaction_context_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_extend_and_use_sales_transaction_context_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3be5f73a87d5d9efe09187240eac889e3e4ac887c1066c3c4edda51275389c67
description: Extend the standard definition to preserve necessary nodes and attributes for your custom requirements.
products:
  - Revenue Cloud
release: "264"
---
# Extend the Sales Transaction Context Definition

Extend the standard definition to preserve necessary nodes and attributes for your custom requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136573e39">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136573e39 ">To extend context definitions: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136573e39 ">
              <p>Context Service Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage <span>Revenue Cloud</span></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136573e39 ">To edit pricing procedures: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136573e39 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Context Service, and then select **Context Definitions.**
2. Locate SalesTransactionContext in the Standard Definitions tab. Standard definitions are read-only.
3. Click the dropdown menu and select **Extend**.
4. Give your extended context definition a name and save your changes.
5. In the Custom Definitions tab, click **Edit** on your new definition.
6. Set the Effective From date to occur earlier than your pricing procedure’s start date.
7. Click **Next**, leave default structure options unchanged, and save.
8. Optional: Under the Map Data tab, click **Edit as SObject Mapping** for Sales Transaction, select **Mark as Default**, and click **Map**.
9. Select your custom definition and click Activate.