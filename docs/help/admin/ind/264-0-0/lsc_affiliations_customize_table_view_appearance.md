---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4727281db80e17210e4585ecd344e156e61ee53b578f2e33f7da75d0d9e0dfb9
title: Customize the Table View Appearance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_affiliations_customize_table_view_appearance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_customize_table_view_appearance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2836ea37a162b2a5807dd9f5eba032b0fabebd7ac3e7280ef98e0ae30c3a32c1
description: Configure the appearance and search capabilities of the Affiliations table view. Customize the view on the account record page by adjusting pagination and defining the sort order for columns.
products:
  - Life Sciences
release: "264"
---
# Customize the Table View Appearance

Configure the appearance and search capabilities of the Affiliations table view. Customize the view on the account record page by adjusting pagination and defining the sort order for columns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127881e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127881e68 ">To access account management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127881e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

[Create Field Sets and Custom Fields for Affiliation Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_create_fields_and_field_sets.htm&release=264.0.0&type=5 "Create the necessary field sets and custom fields on affiliation objects that are required to configure affiliation settings in the Admin Console.")

1. From the App Launcher, find and select **Admin Console**.
2. Select **Account Management**, and then select **Affiliations**.
3. For Apply Settings To, select whether you want to apply the settings to all the profiles in your org or to a specific profile.
    1. To apply the settings to all the profiles in your org, select **SOrg Default**.
    2. To apply the settings to a specific profile in your org, select **Profile**.
4. Under Table View Settings, configure these settings as needed.
    
    **Provider Affiliation Columns Field Set**: Select the field set from the Provider Affiliation object that includes fields to display as columns in the affiliations table view.![The set of fields that are displayed as columns in the table view of affiliations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_affiliations_provider_affiliation_columns_field_set.png)
    
    **Records per Page**: Enter the default number of records to show on each page.
    
    **Fields and Order for Sorting**: Enter comma-separated API names of the fields and their sort order (ASC or DESC). For example, `CreatedDate ASC, EffectiveStartDate DESC`. This setting applies only to the web version of the affiliations table.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note To find a field’s API name, go to the object management settings for the Provider Affiliation object.
    
    **Records per Page Dropdown Values**: Enter comma-separated values for the Records per Page dropdown. For example, 10, 15, 20, 25. The default values are 5, 10, 20, 30.![The records per page dropdown in the table view of affiliations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_affiliations_records_per_page_dropdown_values.png)
    
    **Account Search Field**: Select text fields from the Account object to use for searching for accounts in the affiliations table view.

#### See Also

- [_Salesforce Help:_ Define a Field Set](https://help.salesforce.com/s/articleView?id=ind.os_define_a_field_set_180444.htm&language=en_US)