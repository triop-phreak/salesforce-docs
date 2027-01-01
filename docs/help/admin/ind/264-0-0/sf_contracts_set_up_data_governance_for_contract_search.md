---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3eaf21feefd90fa594e766de1a6cdd1215e90ad75c8596c7f580fa224c17f37
title: Set Up Data Governance for Contract Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_set_up_data_governance_for_contract_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_data_governance_for_contract_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e93213b1fc405bea81c8d837cdd949f78234d93e8fe11e5dfa9092d97bb9dc5
description: Use Data Governance in Data Cloud to secure access to contract document chunks used in vector search. Configure a custom permission to make sure that only authorized access is granted to contract-related data. This setup is optional and required only if you want to replicate your object-level security configurations from the core to Data Cloud.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Up Data Governance for Contract Search

Use Data Governance in Data Cloud to secure access to contract document chunks used in vector search. Configure a custom permission to make sure that only authorized access is granted to contract-related data. This setup is optional and required only if you want to replicate your object-level security configurations from the core to Data Cloud.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note Most of the setup steps for Contract Search data governance in home and companion orgs are the same whether you configure manually or through the prebuilt data kit. The only differences are in how you tag the data lake objects (DLOs) and data model objects (DMOs). Salesforce recommends setting up Contract Search by deploying the Contract Document data kit. See [Set Up Contract Search By Using Prebuilt Data Kit](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_search_datakit_overview.htm&release=264.0.0&type=5 "Use a home or companion org architecture for centralized search, and deploy all required components in a single click with the prebuilt Contract Document data kit.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40615e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40615e79 ">To set up data governance:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40615e79 ">
              <p>Data Cloud Architect [Home Org] </p>
              <p>OR</p>
              <p>Data Cloud One [Companion Org]</p>
              <p> AND
              </p>
              <p>CLM Admin User</p>
              <p> AND </p>
              <p style="margin-bottom:0;">Contracts AI User</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note To use Data Governance features, grant permissions to the listed objects per your chosen policy according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&language=en_US). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.

1. Create a custom permission.
    1. In Setup, find and select **Custom Permissions**.
    2. Click **New**.
    3. Enter AllowContractSearch as the label.
    4. Leave the remaining fields blank.
    5. Save your changes.
2. Create a custom permission set.
    1. In Setup, find and select **Permission Sets**.
    2. Click **New**.
    3. Enter Label as AllowContractSearchPermSet.
    4. Leave the remaining fields blank.
    5. Save your changes.
3. Assign the custom permission to the permission set.
    1. Open **AllowContractSearchPermSet**.
    2. In the Apps section, click **Custom Permissions**.
    3. Click **Edit** and move the **AllowContractSearch** permission from **Available Custom Permissions** to **Enabled Custom Permissions**.
    4. Save your changes.
4. Assign the Contract Search permission set to the integration user.
    
    1. In Setup, find and select **Users**.
    2. Click **Integration User**.
    3. In the Permission Set Assignments section, click **Edit Assignments**.
    4. Move **AllowContractSearchPermSet** from **Available Permission Sets** to **Enabled Permission Sets**.
    5. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note Similarly, assign the permission set to other Data Cloud Architect users who need access to contract-related DLOs and DMOs.
5. Delete the default All Data Access policy.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note This step is required for the existing orgs but not for the new orgs.
    
    1. In App Launcher, find and select **Data Governance**.
    2. From the left panel, click **Policies**.
    3. Click the more actions icon, and then select **Delete**.
    4. Click **Delete**.
6. Create a tag for Contract Search.
    1. From the left panel, click **Tags**.
    2. Click **New**.
    3. Enter the tag name as Contract Search Tag.
    4. Click **Next** and save your changes.
7. Assign the tag to Contract Search DLOs and DMOs.
    1. In the Tags page, click **Tagging Manager**.
    2. By default, **Data Lake Objects** is selected in the dropdown. Tag the required DLOs first, then switch to Data Model Objects and tag the required DMOs.
    3. In the Data Space dropdown, select the appropriate data space.
    4. In the object list, click the name of the object (for example, **ContentDocument**).
    5. Click **Attach New Tag**.
    6. In the search box, enter and select **Contract\_Search\_Tag**.
    7. Select the **Add these tags to <object name>** checkbox.
    8. Save your changes.
    9. Similarly, assign the tag to each object.
        
        The Contract Document chunk and index DLOs and DMOs that you tag for Contract Search differ slightly between manual and prebuilt data kit setups. You don't need to create DLOs for Companion orgs. Only tag the DMO tags as described for both Home and Companion org.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40615e519">Data Lake Object (DLO)</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40615e522">Data Model Object (DMO)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Data Lake Object (DLO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d40615e519 ">ContractDocVerContentDoc</td>

                    <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d40615e522 ">Contract Doc Version Content Doc</td>

                  </tr>
                  <tr class="">
                    <td data-label="Data Lake Object (DLO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d40615e519 ">ContractDocumentVersion</td>

                    <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d40615e522 ">Contract Document Version</td>

                  </tr>
                  <tr class="">
                    <td data-label="Data Lake Object (DLO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d40615e519 ">
                      <ul>
                        <li>Data kit setup: Contract Document Search chunk</li>

                        <li>Manual setup: Contract Document Version chunk</li>

                      </ul>
                    </td>

                    <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d40615e522 ">
                      <ul>
                        <li>Data kit setup: Contract Document Search chunk</li>

                        <li>Manual setup: Contract Document Version chunk</li>

                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Data Lake Object (DLO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d40615e519 ">
                      <ul>
                        <li>Data kit setup: Contract Document Search index</li>

                        <li>Manual setup: Contract Document Version index</li>

                      </ul>
                    </td>

                    <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d40615e522 ">
                      <ul>
                        <li>Data kit setup: Contract Document Search index</li>

                        <li>Manual setup: Contract Document Version index</li>

                      </ul>
                    </td>

                  </tr>
                </tbody>
              </table>
        
        After tagging all required DLOs, switch the dropdown to Data Model Objects and tag the corresponding DMOs.
    10. Click **Done**.
8. Create an access policy for the tagged DMOs
    1. From the left panel, click **Policies**.
    2. Click **New**, and then click **Next**.
    3. In the new tab, enter the policy name as AllowContractSearchAccess.
    4. Set the policy name: AllowContractSearchAccess.
    5. Click **Next**.
    6. Set these values:
        
         
        | Field | Value |
        | --- | --- |
        | Resource | Object |
        | Action | Allow Access |
        | Variable | Tag |
        | Operator | Is In |
        | Value | Contract Search Tag |
    7. From the left panel, click the Users icon.
    8. Set these values:
        
         
        | Field | Value |
        | --- | --- |
        | Take Action On | All users who meet all conditions (AND) |
        | Variable | Assigned Permission |
        | Operator | Is In |
        | Value | AllowContractSearch |
    9. Click **Save and Activate**.