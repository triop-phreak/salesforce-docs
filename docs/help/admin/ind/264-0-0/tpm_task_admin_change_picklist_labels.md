---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30e037812be67ba211b31c5ef3cfb4cf4d721bc68705a0486cb74daf26b4e926
title: Translate the Product Level Picklist Labels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_admin_change_picklist_labels.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_change_picklist_labels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ac5d383ac93bceae99a10be93a4a747bd3f89abf117d9bcf93fb150d4d6ae8c
description: Translate the labels for the product level picklist, which is used when you create or edit a product or product group.
products:
  - Consumer Goods
release: "264"
---
# Translate the Product Level Picklist Labels

Translate the labels for the product level picklist, which is used when you create or edit a product or product group.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45567e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45567e66 ">To translate product level picklist labels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45567e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Translate, and click **Translate**.
2. Select a language.
3. For Setup Component, select **Picklist Value**.
4. For Object, select **Product**, and expand the Product Level node.
5. In the Picklist Value Label Translation column, enter a label for each product value.
6. Save your changes.

Similarly, you can translate the labels for related picklists, such as Product Aggregation Levels in the Customer Template object, Available Product Levels in the Customer Business Plan and Promotion Template objects, Displayed Product Levels in the Promotion Template object, and Storage Levels in the KPI Definition object.