---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42974055b33dae98842840eca803b76a46136984f7a521af33c167f119312538
title: Add a Provider Card to a Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_management_provider_card_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_provider_card_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fc6502857a14d8009dae519bb1f735320f084667ac64fc8203c68a9150c3811
description: Help users access the provider card on the account tab in the iPad.
products:
  - Life Sciences
release: "264"
---
# Add a Provider Card to a Record Page

Help users access the provider card on the account tab in the iPad.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d189797e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189797e68 ">To add the provider card to a record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189797e68 ">Life Science Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select the Account record.
2. In the top-right corner, click ![Gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_gear.png) and select **Edit Page**.
3. Move the Actionable Relationship Graph component onto the record page.
    
    If you create a graph with a root node of your choice, make sure you add the ARC Relationship Graph Lightning App Builder component to the root node’s record page.
4. In the properties pane, enter a label for the graph.
5. For Graph Name, select the label of the graph.
6. Create a filter for the card to appear only in the mobile.
    1. In the Set Component Visibility section, click **Add Filter**.
    2. Select **Device** as the filter type.
    3. In Field, select **Form Factor**.
    4. In Operator, select **Equals**.
    5. In Value, select **Phone**.
    6. Save your changes.

#### See Also

- [Add ARC Relationship Graph Component to Record Pages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_relationship_graph.htm&type=5&language=en_US)