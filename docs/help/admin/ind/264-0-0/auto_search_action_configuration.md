---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39d44c53d85fd58e4959e63f467c26d03e9659eca70a1ec3fef3b9b6fee01d0e
title: Create a Search Action Configuration for Vehicle Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_search_action_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_search_action_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ab44df1067a5baaf59bb1f96a3a5bed484e651dc56702cd7e6dfb6c1be138e4
description: Create an action configuration to define the types of actions users can take on search results. When users search for vehicles, they can also select multiple search results and transfer the vehicles to a destination location of their choice. For this, create a Lightning Web Component action for Vehicle Transfer and add it to the search criteria configuration.
products:
  - Automotive
release: "264"
---
# Create a Search Action Configuration for Vehicle Inventory

Create an action configuration to define the types of actions users can take on search results. When users search for vehicles, they can also select multiple search results and transfer the vehicles to a destination location of their choice. For this, create a Lightning Web Component action for Vehicle Transfer and add it to the search criteria configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41196e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41196e63 ">To create a search action configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41196e63 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Enable the Criteria-Based Search and Filter feature in your org.

1. From Setup, enter Criteria in the Quick Find box, then select **Criteria-Based Search and Filter**.
2. On the Action Configuration tab, click **New**.
3. Enter a name for the action such as Transfer Vehicles.
    
    The name you enter here is displayed as the label of the action button in the Search Results section for your users.
4. The API name field is autopopulated.
5. The Action Scope fields shows Global by default.
6. Enter a description.
7. For Action Type, select **LightningWebComponent**.
8. For Action Reference, select **Vehicle Transfer**.
9. Click **Save**.

#### See Also

- [_Salesforce Help_: Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter.htm&language=en_US)