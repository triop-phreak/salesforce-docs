---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5879435270ddd3ef6c98a0c2cc25085f2910f06cf0fcc6dda51bc54d1c2a45d1
title: Call a Lookup Table from an Integration Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/invoke_decision_matrix_integration_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.invoke_decision_matrix_integration_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f25fedfa4e7d71c31a020736496ed82d3dff8cfc7487c7a3c59f9afda5a8203a
description: To call a lookup table from an Integration Procedure, and return the specified matrix’s results to the Integration Procedure, use the Decision Matrix Action.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Call a Lookup Table from an Integration Procedure

To call a lookup table from an Integration Procedure, and return the specified matrix’s results to the Integration Procedure, use the Decision Matrix Action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5515e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5515e69 ">To access Omnistudio to create and modify an Integration Procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5515e69 ">Omnistudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5515e69 ">To access Business Rules Engine to create and activate a decision matrix or
              decision table version:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5515e69 ">Rules Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5515e69 ">To call a lookup table from an Integration Procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5515e69 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

You can call only active lookup tables from an Integration Procedure.

1. From the App Launcher (![App launcher icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png)), find and select **Omnistudio**.
2. From the app navigation menu, select **Omnistudio Integration Procedures**.
3. Select an Integration Procedure, and then select the version that you want to modify.
4. From the Actions panel, drag **Decision Matrix Action** onto the Structure panel.
5. In the Decision Matrix Properties section, specify these decision matrix or decision table action properties:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5515e168">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5515e171">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5515e168 ">Matrix Input Parameters: Data Source</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5515e171 ">The name of a data JSON node in the Integration Procedure that contains a
                  value to pass to the decision matrix.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5515e168 ">Matrix Input Parameters: Filter Value</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5515e171 ">The name of the corresponding decision matrix input variable that accepts
                  the value.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5515e168 ">Matrix Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5515e171 ">The name of the decision matrix that you want to call.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5515e168 ">Remote Options</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5515e171 ">
                  <p>Additional options to pass to the Decision Matrix. These options are
                    predefined, but you can also pass options specific to the matrix.</p>
                  <ul>
                    <li><code>executionDateTime</code> — Sets the Effective Date of the
                      Decision Matrix.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5515e168 ">Default Matrix Result</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5515e171 ">Value to return if the Decision Matrix returns null</td>

              </tr>
            </tbody>
          </table>
    
    For example, if you're adding a decision matrix with the name StudentDiscountEligibility, and the input variables that the matrix takes are `Age` and `GPA`, then enter these values:
    
    - Matrix Name: StudentDiscountEligibility
    - Matrix Input Parameters:
        
         
        | Data Source | Filter Value |
        | --- | --- |
        | Age | Age |
        | GPA | GPA |
6. From the Actions panel, drag the **Response Action** component, and place it below the Decision Matrix Action in the Structure panel.
7. Enter these properties:
    - Send JSON Path: Enter the element name of the Decision Matrix Action. This path is used as the JSON node to store the data.
    - Send JSON Node: Specify a new name for the parent node in the outgoing request. For example, my\_output.
8. Click **Preview**.
9. In the Input Parameters panel, add Key/Value pairs.
    
    For example:
    
     
    | Key | VALUE |
    | --- | --- |
    | Age | 16 |
    | GPA | 3.5 |
10. Click **Execute**.
    
    Here’s what the output looks like:
    
    ```
    {
      "my_output": {
        "result": [
          {
            "Qualified": true
          }
        ]
      }
    }
    ```