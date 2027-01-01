---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9df634e388a119bc79d176ce5eccd9d0937857b0b6dca16dd5cb6e9db5fd3a82
title: Configure Core Affiliation Behavior
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_affiliations_configure_core_affiliation_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_configure_core_affiliation_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cf56d59055a4e4379bde81f0a1d4559f32c4e4274c86b5e79e408cce5a79048
description: Use General Settings in the Admin Console to configure core behaviors and views for the Affiliations tab on an account record page. These settings control aspects such as the creation of reverse affiliations and how the affiliation type, hard or soft, is determined. The settings also manage the visibility of the network graph view, and the fields used for uniqueness validation.
products:
  - Life Sciences
release: "264"
---
# Configure Core Affiliation Behavior

Use General Settings in the Admin Console to configure core behaviors and views for the Affiliations tab on an account record page. These settings control aspects such as the creation of reverse affiliations and how the affiliation type, hard or soft, is determined. The settings also manage the visibility of the network graph view, and the fields used for uniqueness validation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113066e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113066e68 ">To access account management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113066e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Prerequisite: [Create Field Sets and Custom Fields for Affiliation Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_create_fields_and_field_sets.htm&release=264.0.0&type=5 "Create the necessary field sets and custom fields on affiliation objects that are required to configure affiliation settings in the Admin Console.")

1. From the App Launcher, find and select **Admin Console**.
2. Select **Account Management**, and then select **Affiliations**.
3. For Apply Settings To, select whether you want to apply the settings to all the profiles in your org or to a specific profile.
    1. To apply the settings to all the profiles in your org, select **SOrg Default**.
    2. To apply the settings to a specific profile in your org, select **Profile**.
4. Under General Settings, configure these settings as needed.
    
    - Disable reverse: Select to disable the creation of reverse provider affiliation records.
    - Set affiliation type for provider affiliations: Select to set the affiliation type as Soft or Hard for provider affiliation records based on predefined criteria in HardAffiliationHandler trigger. If the trigger is enabled, it updates the affiliation type field according to its logic; otherwise, the user-selected value is retained.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Admins must enable this trigger in the setup.
    - Enable network view: Select to enable the network view on the affiliation tab.
    - Provider Affiliation Unique Field Set: Select the field set from the Provider Affiliation object that includes a combination of values to uniquely identify a provider affiliation record based on predefined criteria in the AffiliationUniquenessGenericHandler trigger.
5. Save your changes.

#### See Also

- [_Salesforce Help:_ Define a Field Set](https://help.salesforce.com/s/articleView?id=ind.os_define_a_field_set_180444.htm&language=en_US)
- [_Salesforce Help:_ Map Direct and Reverse Affiliation Roles](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_map_direct_and_reverse_roles.htm&release=264.0.0&type=5 "Simplify relationship management by automatically creating a reverse role for every direct role you define. For instance, when you map a healthcare professional (HCP) as an employee of a healthcare organization (HCO), Life Sciences Cloud automatically creates the reverse relationship, designating the HCO as the HCP's Employer. This automation eliminates manual inverse entries and ensures consistent, efficient relationship management.")