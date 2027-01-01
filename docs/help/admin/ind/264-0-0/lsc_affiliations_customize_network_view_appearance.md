---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0d5a221bfe5b42ecea240ca1a02c3697fd3e5a690238b329dd3b76b47322109
title: Customize the Network View Appearance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_affiliations_customize_network_view_appearance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_customize_network_view_appearance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c4f1c9ad20ce542be741713b8e2329e73aaef99b9fca204bbf3ce909e9d6fbf
description: Customize the color and thickness of connectors (edges) between accounts in the network view of affiliations by using Use Network View Settings. You can also configure the filters available to users within the network view by referencing field sets on the Provider Affiliation Product object.
products:
  - Life Sciences
release: "264"
---
# Customize the Network View Appearance

Customize the color and thickness of connectors (edges) between accounts in the network view of affiliations by using Use Network View Settings. You can also configure the filters available to users within the network view by referencing field sets on the Provider Affiliation Product object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129629e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129629e68 ">To access account management settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129629e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Prerequisite: [Create Field Sets and Custom Fields for Affiliation Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_create_fields_and_field_sets.htm&release=264.0.0&type=5 "Create the necessary field sets and custom fields on affiliation objects that are required to configure affiliation settings in the Admin Console.").

1. From the App Launcher, find and select **Admin Console**.
2. Select **Account Management**, and then select **Affiliations**.
3. For Apply Settings To, select whether you want to apply the settings to all the profiles in your org or to a specific profile.
    1. To apply the settings to all the profiles in your org, select **SOrg Default**.
    2. To apply the settings to a specific profile in your org, select **Profile**.
4. Under Network View Settings, configure these settings as needed.
    
    **Connector Color Field**: Select a custom or formula field containing a hexadecimal code to determine the connector color in the network view. The default value is `#808080` (gray).![The color of the connectors linking accounts in the affiliations network view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_affiliations_connector_color_field.png)
    
    **Connector Thickness Field**: Select a custom or formula number field to determine the thickness of the connectors in the network view. The default is Affiliation Strength Type.![The thickness of the connectors connecting accounts in the affiliations network view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_affiliations_connector_thickness_field.png)
    
    **Provider Affiliation Product Filters Field Set**: Select the field set from the Provider Affiliation Product object. The fields in this set are available as filters in the network view.![The filters in the network view of affiliations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_affiliations_provider_affiliation_product_filters_field_set.png)
5. Save your changes.

#### See Also

- [_Salesforce Help:_ Define a Field Set](https://help.salesforce.com/s/articleView?id=ind.os_define_a_field_set_180444.htm&language=en_US)