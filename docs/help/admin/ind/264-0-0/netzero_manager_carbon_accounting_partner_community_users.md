---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d70b73aa1e5c2b77efc27910177a9ac491d9c356799176fbe1d28b2dbd6de3b8
title: Carbon Accounting for Partner Community Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_carbon_accounting_partner_community_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_carbon_accounting_partner_community_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5a9bfeb893ab3ad41832966a3ce9a78a2c7f16eac62df51ccfa53c785fda7df
description: Partner community users can use Experience Cloud and the Experience Cloud site that you create to upload their emissions data in Net Zero Cloud for carbon accounting.
products:
  - Net Zero
release: "264"
---
# Carbon Accounting for Partner Community Users

Partner community users can use Experience Cloud and the Experience Cloud site that you create to upload their emissions data in Net Zero Cloud for carbon accounting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32154e73">Permission Set Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32154e73 "> To manage partner users:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32154e73 ">Manage External Users</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32154e73 ">To set field-level security:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32154e73 ">Manage Profiles and Permission Sets And Customize Application</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32154e73 ">To set sharing rules:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32154e73 ">Manage Sharing</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32154e73 ">To enable partner community users to use Experience Cloud:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32154e73 "><span>Net Zero Cloud</span>: Carbon Accounting for Partners</td>

        </tr>
      </tbody>
    </table>

To share data, your partner community users can use sharing sets and a sharing rule category. For example, a financial services company has to account for emissions from the companies that they’ve invested in.

Based on the partner community licenses for your organization, these groups and sharing rule category are created. You can use them to create sharing sets that grant all Experience Cloud site, portal, or Salesforce users access to specific data. For more information about sharing sets, see [Creating a Sharing Set](https://help.salesforce.com/s/articleView?id=platform.networks_setting_light_users.htm&language=en_US).

 
| Group or Category | Description |
| --- | --- |
| All Partner Portal Users group | Contains all partner users in your organization. |
| All Internal Users group | Contains all Salesforce users in your organization. |
| Roles and Internal Subordinates sharing rule category | Lets you create sharing rules to choose specific Salesforce users in your organization by role, including users in roles below the selected role. Partner roles are excluded. |

- **[Set Up Your Org for Partner Community Users](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_set_up_your_org_for_partner_community_users.htm&release=264.0.0&type=5)**  
    The parent company consolidates greenhouse gas emissions within its organizational structure from partner community users. Net Zero Cloud uses the consolidated data to calculate the emissions inventory based on the consumption and procurement data.
- **[Net Zero Cloud Objects Available to Partner Community Users](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_objects_available_to_partner_community_users.htm&release=264.0.0&type=5)**  
    Partner community users can access the Net Zero Cloud objects to do their carbon accounting and share data using Experience Cloud.
- **[How Inventory Is Calculated for Emissions from Partner Community Users](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_inventory_is_calculated_for_partner_community_users.htm&release=264.0.0&type=5)**  
    Partner community users can use Experience Cloud and the Experience Cloud site that you create to upload their emissions data in Net Zero Cloud.

#### See Also

- [Set Up Access for Your Suppliers, Partners, and Affiliates](https://help.salesforce.com/articleView?id=ind.netzero_setup_access_for_your_suppliers_partners_and_affiliates.htm&type=5&language=en_US)
- [Experience Cloud](https://help.salesforce.com/s/articleView?id=experience.networks_overview.htm&type=5&language=en_US)