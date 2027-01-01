---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c6a7f0e26c5e951b01e59ce603e69278040e056a2465fc205f670308a68a64e
title: Map Salesforce and Account Engagement Custom Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_map_custom_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_map_custom_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7b88566f250bba4cd50d5e9704007c3a4ccc7dc42fcd67590ccbadfb82e5dde
description: To allow syncing, map prospect and account custom fields.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Map Salesforce and Account Engagement Custom Fields

To allow syncing, map prospect and account custom fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41543e42">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41543e42 ">To map fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41543e42 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

Keep these considerations in mind when mapping fields.

- Before you can map custom fields, [create the corresponding custom field](https://help.salesforce.com/s/articleView?id=mktg.pardot_fields_create_custom_field.htm&release=264.0.0&type=5 "When the default fields in Account Engagement don’t capture the prospect data you need, create your own custom fields. You can map and sync your custom fields with the CRM.") in Account Engagement.
- If a Salesforce field is already mapped, it doesn’t display in the dropdown.
- If your Salesforce connector user doesn't have visibility to the Salesforce field, it doesn't display in the dropdown.
- Custom field mapping isn’t case sensitive. For example, the two custom fields Account\_Type and account\_type on the contact record must map to the same field on the prospect record.
- To map a custom field on both the lead object and contact object to the same Account Engagement field, the API name of the Salesforce fields must be identical.
- Account Engagement fields don’t sync with lookup or geolocation Salesforce field types. Learn [how sync behavior works](https://help.salesforce.com/s/articleView?id=mktg.pardot_sync_behavior_works.htm&type=5&language=en_US).
- Don’t map number type fields to Salesforce phone type fields. Phone fields contain non-number characters and don’t sync correctly. Instead, map Salesforce phone type fields to text type fields.

1. Open the Prospect Fields page.
    - In Account Engagement, select **Admin** | **Configure Fields** | **Prospect Fields**.
    - In the Lightning app, select **Account Engagement Settings** | **Object and Field Configuration** | **Prospect Fields**.
2. From the Salesforce Field Name dropdown, choose the field you want to map.
3. To sync field setting changes from Salesforce, select **Use pre-defined values (for checkboxes, radio buttons, drop downs, and multi-selects)**.
4. (Optional) Edit sync behavior.

Repeat these steps for each custom field you want to sync.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Mapping an Account Engagement custom field with a Salesforce field doesn’t trigger a sync with the CRM.