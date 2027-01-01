---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b872be67e63b73bfca541651a36138df390e8aef797b1000345ed4ffeade38a3
title: Call an Expression Set from an Integration Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/invoke_expression_set_integration_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.invoke_expression_set_integration_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb34edf073c84467f5e943230e3e0016ab18b9fa7cfd051772946dc2af453aef
description: To call an expression set from an Integration Procedure, and return the specified expression set’s results to the Integration Procedure, use the Expression Set Action.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Call an Expression Set from an Integration Procedure

To call an expression set from an Integration Procedure, and return the specified expression set’s results to the Integration Procedure, use the Expression Set Action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21642e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21642e69 ">To access Omnistudio to create and modify an Integration Procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21642e69 ">Omnistudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21642e69 ">To access Business Rules Engine to create and activate an expression set
              version:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21642e69 ">Rules Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21642e69 ">To call an expression set from an Integration Procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21642e69 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

You can call only expression sets that have at least one active version from an Integration Procedure.

To call expression sets that have a context definition, first hydrate the context definition and then use Context IDs that you use to hydrate context data in the payload. See [Create a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm&language=en_US).

To call expression sets that use Decision Explainer, define **actionContextCode** and **explainabilitySpecName** as keys in remote properties in the Integration Procedure.

1. From the App Launcher (![App launcher icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png)), find and select **Omnistudio**.
2. From the app navigation menu, select **Omnistudio Integration Procedures**.
3. Select an Integration Procedure, and then select the version that you want to modify.
4. From the Actions panel, drag **Expression Set Action** onto the Structure panel.
5. In the Remote Properties section, for Configuration Name, enter the name of the expression set that you want to call.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
    
    Note Don’t edit any other properties.
6. Enter these properties:
    - Send JSON Path: Specify a node for the data JSON that’s sent in the outgoing request. For example, input.
    - Send JSON Node: Specify a new name for the parent node in the outgoing request. For example, my\_input.
7. From the Actions panel, drag **Response Action** after the Expression Set Action section in the Structure panel.
8. Enter these properties:
    - Send JSON Path: Enter the element name of the Expression Set Action. This path is used as the JSON node to store the data.
    - Send JSON Node: Specify a new name for the parent node in the outgoing request. For example, my\_output.
9. Click **Preview**.
10. In the Input Parameters section, click **Edit as JSON**, and then provide the input values in this format:
    
    ```
    { 
      Name of the Send JSON Path specified in the Expression Set Action: {
        “input variable 1”: “value1”,
        “input variable 2”: “value2”,
        “input variable n”: “valueN”,
       }
    }
    ```
    
    For example:
    
    ```
    {
        "input": {
            "GPA": "3.5",
            "Fees": "20000",
            "Birthdate": "2005-09-01"
        }
    }
    ```
    
    Here:
    
    - `input` is the name of the Send JSON Path specified in the Expression Set Action.
    - `GPA`, `Fees`, and `Birthdate` are the input variables in the expression set that’s invoked by using the Expression Set Action.
11. Click **Execute**.
    
    The expression set output for the input values that you entered appears.