---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d13022d3bfce6cf7a569114321865f9cb0d5d92d7e4b49f8c07f9a1072bd7883
title: Enable and Disable State and Country/Territory Picklists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_state_country_picklist_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklist_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a32985e46e699a133b772cd7f4357a847cb2df5953469cafd753c8f633d4317
description: When you enable state and country/territory picklists, the picklists are immediately available to users. However, it can take some time for Salesforce to populate the ISO code fields on existing records. If users try to edit the state or country/territory on a record before the code field is populated, they’re prompted to select a code value.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Enable and Disable State and Country/Territory Picklists

When you enable state and country/territory picklists, the picklists are immediately available to users. However, it can take some time for Salesforce to populate the ISO code fields on existing records. If users try to edit the state or country/territory on a record before the code field is populated, they’re prompted to select a code value.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except Database.com</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73210e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73210e64 ">To turn state and country/territory picklists on and off:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73210e64 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter State and Country/Territory Picklists in the Quick Find box, then select **State and Country/Territory Picklists**.
2. On the State and Country/Territory Picklists setup page, click **Enable Picklists for Address Fields** to turn on the picklists.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note
    
    - You can also enable state and country/territory picklists when you finish converting existing, text-based data to picklist values. See [Convert State and Country/Territory Data](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_convert_data.htm&release=264.0.0&type=5 "To convert text-based state and country/territory data to picklist-compatible values, select specific text values and choose the standard values you want to map them to. For example, you can select all occurrences of “USA” and change them to “United States.”").
    - When you enable State and Country/Territory Picklists, history tracking changes from text to picklist fields.
3. To turn off state and country/territory picklists, click **Disable** on the State and Country/Territory Picklists setup page.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)
    
    Important
    
    If you disable state and country/territory picklists:
    
    - For records that you haven’t saved since enabling picklists, state and country/territory values revert to their original text values.
    - For records that you’ve saved since enabling picklists, state, country, and territory integration values replace original text values.
    - References to state and country/territory picklists in customizations—such as workflow field updates, email templates, and Visualforce pages—become invalid.
    - Columns and filters that refer to picklist fields in reports and list views disappear.
    - You can’t edit state and country/territory fields in reports.

#### See Also

- [Let Users Select States, Countries, and Territories from Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_overview.htm&release=264.0.0&type=5 "State and country/territory picklists let users select states, countries and territories from predefined, standardized lists, instead of entering state and country/territory data into text fields. State and country/territory picklists offer faster and easier data entry. They help to ensure cleaner data that can be harnessed for other uses—in reports and dashboards, for example. They protect data integrity by preventing typos, alternate spellings, and junk data—even in records updated through the API.")