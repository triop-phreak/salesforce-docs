---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d24fd5094c8cb78438c60b43b1b9c4b5f8694275ac6a51f040ae7f5482f09c26
title: Create localizationKey Field in Data Type Option
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_localizationkey_datatype_option.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_localizationkey_datatype_option.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41a53ad73b5ec65fc00657edfb32c18bef54f2c2e857a9bef0da974f0677e04f
description: To update and match data with your existing records, create a formula field with a unique identifier in the Data Type Option object.
products:
  - Consumer Goods
release: "264"
---
# Create localizationKey Field in Data Type Option

To update and match data with your existing records, create a formula field with a unique identifier in the Data Type Option object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86941e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86941e60 ">To create a formula field:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86941e60 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Search for and select **Data Type Option**.
3. Select **Fields & Relationships**.
4. Click **New**.
5. Select **Formula** as the data type, and click **Next**.
6. In Field Label and Field Name, enter localizationKey.
7. Select **Text** as the formula return type, and click **Next**.
8. Enter the formula, and click **Next**. `cgcloud__Data_Type__r.Name + '.' + TEXT(cgcloud__Data_Type__r.cgcloud__Sales_Org__c) + '.' + cgcloud__Code__c`
9. Select **Visible** for the profile that’s used to import the data (typically the System Administrator profile), and then click **Next**.
10. Deselect the checkbox in the Add field column, and save your changes.