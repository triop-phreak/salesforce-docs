---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2480d97d914cc46610d284ac7c15dc6258a803da8807e31f7bdc3b516cfd1b81
title: Configure Territory Hierarchy Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_configure_territory_hierarchy_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_configure_territory_hierarchy_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f07437e258d8485ca1e2bafb12227718c15ae3d6af8e688c19f6fa21ad3cae93
description: Create and activate a policy that grants your users access to Data 360 records they own or that are assigned to their territory or a child territory.
products:
  - Data 360
release: "264"
---
# Configure Territory Hierarchy Policies

Create and activate a policy that grants your users access to Data 360 records they own or that are assigned to their territory or a child territory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d186400e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d186400e67 ">To create and activate a data access policy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d186400e67 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you create the policy, complete these tasks.

- Ingest the territory hierarchy. See [Ingest Hierarchical Data](https://help.salesforce.com/s/articleView?id=data.c360_a_ingest_hierarchy_data.htm&release=264.0.0&type=5 "Bring Salesforce CRM organizational hierarchies into Data 360. Data 360 supports only Role, Manager, and Territory hierarchies. After ingestion, reference these hierarchies in hierarchy-based record-level security (RLS) policies."). The hierarchy operator doesn’t appear in Policy Builder until you complete hierarchy setup.
- Make sure your org runs Salesforce Winter ’27 or later. Territory hierarchy policies have no Salesforce Standard Data Model (SSOT) package version requirement.
- Confirm that hierarchy ingestion created these data lake objects (DLOs): User, Territory2, UserTerritory2Association, and ObjectTerritory2Association. Make sure records have object-territory associations (OTAs) and users have user-territory associations (UTAs). See [Ingest Hierarchical Data](https://help.salesforce.com/s/articleView?id=data.c360_a_ingest_hierarchy_data.htm&release=264.0.0&type=5 "Bring Salesforce CRM organizational hierarchies into Data 360. Data 360 supports only Role, Manager, and Territory hierarchies. After ingestion, reference these hierarchies in hierarchy-based record-level security (RLS) policies.").

To create and activate the policy:

1. In Data 360, go to **Data Governance**.
2. Click **Policies**, click **New**, select **Data Access**, and click **Next**.
    
    For details, see [Create a Record-Level Policy in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_rls_policy.htm&release=264.0.0&type=5 "Define who can access specific records within an object based on user and data attributes.").
3. Select **Rules**.
4. From the Resource dropdown menu, select **Record**.
5. From the Action dropdown menu, select **Allow access**. In **Apply To Object**, select the data lake object or data model object that contains the records to protect.
    
    A policy protects one object.
6. For **Operator**, select **Is Hierarchically Above In**. For **Value**, select **Territory Hierarchy**.
7. For **Variable**, select a field that holds the record owner’s user ID, such as `OwnerId`.
    
    Fields such as `AccountId` or `TerritoryId` don’t hold a user ID. To learn how the policy uses this field, see [Access Grants with Territory Hierarchy](https://help.salesforce.com/s/articleView?id=data.c360_a_territory_hierarchy_access.htm&release=264.0.0&type=5 "If your users work in sales territories, a territory hierarchy policy gives them access to records they own and records assigned to their territory or any territory that belongs to it.").
8. Click **Save and Activate**.

Test the policy with a user in a parent territory, a user in a child territory, a user in an unrelated territory, and the record owner. Compare the results with the example in [Access Grants with Territory Hierarchy](https://help.salesforce.com/s/articleView?id=data.c360_a_territory_hierarchy_access.htm&release=264.0.0&type=5 "If your users work in sales territories, a territory hierarchy policy gives them access to records they own and records assigned to their territory or any territory that belongs to it.").