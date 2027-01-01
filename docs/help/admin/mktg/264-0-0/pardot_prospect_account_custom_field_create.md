---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b0701ddcf2a72d9e430707080e815b40ac3d2de30f2c00df1d6fe4b9c6c67de
title: Create Custom Account Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_prospect_account_custom_field_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_account_custom_field_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76951aba613a2d2534306316a2cbbea1d6e0011b270b7090376547235e902656
description: When a default field doesn’t capture the prospect account data you need, an admin can create custom fields in Account Engagement. Then, map and sync custom fields with Salesforce account fields.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create Custom Account Fields

When a default field doesn’t capture the prospect account data you need, an admin can create custom fields in Account Engagement. Then, map and sync custom fields with Salesforce account fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33779e42">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33779e42 ">To create custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33779e42 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Account Fields page.
    - In Account Engagement, select **Admin** | **Configure Fields** | **Account Fields**.
    - In the Lightning app, select **Account Engagement Settings** | **Object and Field Configuration** | **Account Fields**.
2. Click **\+ Add Custom Field**.
3. Name the field. The name is used internally for identification and isn’t visible to prospects.
4. Select a field type from the dropdown.
5. Don’t change the custom field ID. This ID isn’t visible to prospects.
6. Map the field to a Salesforce field name.
7. Choose optional field settings.
8. When finished, click **Create custom field** to save.

When you map a new custom prospect account field, Salesforce account field values don’t sync automatically. To update all field values, trigger a full sync.