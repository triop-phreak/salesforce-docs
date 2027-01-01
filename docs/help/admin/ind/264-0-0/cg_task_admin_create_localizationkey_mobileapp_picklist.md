---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e9876e2b59f233364e370093b0da7bae95bdfc1197df3bd357cd1214717f301
title: Create localizationKey Field in Mobile App Picklist Mapping Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_localizationkey_mobileapp_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_localizationkey_mobileapp_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 577abd6c0c0ecd8daff6aaa4aa1fa9f8c05ffb42d9ad586a064060fb52bbabce
description: To update and match data with your existing records, create a formula field with a unique identifier in the Mobile App Picklist Mapping Extension object.
products:
  - Consumer Goods
release: "264"
---
# Create localizationKey Field in Mobile App Picklist Mapping Extension

To update and match data with your existing records, create a formula field with a unique identifier in the Mobile App Picklist Mapping Extension object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98024e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98024e60 ">To create a formula field:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98024e60 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Search for and select **Mobile App Picklist Mapping Extension**.
3. Select **Fields & Relationships**.
4. Click **New**.
5. Select the **Formula** data type, and click **Next**.
6. In Field Label and Field Name, enter localizationKey.
7. Select the **Text** formula return type, and click **Next**.
8. Enter the formula, and click **Next**. `cgc_sync__ParentPicklist__r.cgc_sync__Object__c + '.' + cgc_sync__ParentPicklist__r.cgc_sync__Field__c + '.' + cgc_sync__Picklist_Value__c + '.' + TEXT(cgc_sync__Business_Area__c)`.
9. Select **Visible** for the profile that’s used to import the data (typically the System Administrator profile), and then click **Next**.
10. Deselect the Add field checkbox, and save your changes.