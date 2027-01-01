---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce302fc8c687480069ad3a0df7d5232dda3ba4dec01c8d4b0c6c79f4e59344b3
title: Row-Level Security Example Based on Role Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_insights_role_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_insights_role_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae8c11132bff3673b8ae95192aa09114c15e84dfbadcca6dfa89774ed85dc371
description: This policy leverages the Salesforce Role Hierarchy to allow managers/supervisors to view not only their own records but also the records belonging to their subordinates. This capability uses the specialized hierarchy operator in Data 360.
products:
  - Sales Cloud
release: "264"
---
# Row-Level Security Example Based on Role Hierarchy

This policy leverages the Salesforce Role Hierarchy to allow managers/supervisors to view not only their own records but also the records belonging to their subordinates. This capability uses the specialized hierarchy operator in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales in <strong>Max Edition</strong> and <strong>Agentforce 1 Edition</strong>, or with Agentforce for Sales Add-On license in <strong>Core</strong>, <strong>Advanced</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20680e83">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20680e83 ">To set up Sales Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20680e83 ">Sales Insights Admin</td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20680e83 ">To manage Sales Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20680e83 ">Data Cloud Architect (or System Administrator)</td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20680e83 ">To use Sales Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20680e83 ">Tableau Next Limited Consumer and Data Cloud User</td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20680e83 ">To manage and use Sales Insights in companion orgs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20680e83 ">Tableau Next Limited Consumer and Data Cloud One User</td>

          </tr>
        </tbody>
      </table>

1. Determine which data DMO to include in the policy. The policy must be applied to the DMO being secured, linking its owner field back to the user/role structure.
    
    |  |  |
    | --- | --- |
    | DMO | ssot\_\_Opportunity\_\_dlm |
    | Description | The fact object containing sales opportunity details. |
    | Controlling Field (User Context) | ssot\_\_OwnerId\_\_c (Record Owner ID) |
2. Add Policy/Author
    
    1. In the Data Governance Policy Builder, create a new Data Policy.
    2. Select the DMO: ssot\_\_Opportunity\_\_dlm.
    3. Set the Action to Allow.
    4. Define the Condition using the hierarchy operator.
    5. Set the rule to Allow access to the record IF the logged-in user is hierarchically above the record owner in the Role Hierarchy.
        
        - **_Condition Logic (Conceptual Implementation):_** **_ssot\_\_Opportunity\_\_dlm.ssot\_\_OwnerId\_\_c Is Hierarchically Above In $Role Hierarchy_**
    
    Interpretation: Deny access to the record if the logged-in user's role is NOT hierarchically above the record owner's role, thus limiting visibility to the user's role and all roles above them in the hierarchy.