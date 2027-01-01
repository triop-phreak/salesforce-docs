---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2c815a15b149d64cdcb8f23b99c410422559ba1a6ab7877ec3a5bccfa4b4bd3
title: Create a Qualification Procedure Expression Set for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_qualification_rules_expression_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_qualification_rules_expression_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44b32a9304b2be1589e8efbfbfbe9804fe48cb567ebf4303109963cfaf13b458
description: Create two Qualification Procedure Expression Sets that execute qualification rules on products through Context Definition. One runs Agent (User object) based qualification and another runs Customer Community User (Person Account object) based qualification rules.
products:
  - Financial Services
release: "264"
---
# Create a Qualification Procedure Expression Set for Digital Origination for Lending

Create two Qualification Procedure Expression Sets that execute qualification rules on products through Context Definition. One runs Agent (User object) based qualification and another runs Customer Community User (Person Account object) based qualification rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76371e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76371e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76371e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76371e69 ">To configure qualification rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76371e69 ">
              <p>Product Catalog Management Designer permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Rule Engine Designer permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76371e69 ">To run qualification rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76371e69 ">Product Catalog Management Viewer permission set</td>

          </tr>
        </tbody>
      </table>

Before getting started, learn more about Business Rules Engine [Expression Sets](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&type=5&language=en_US).

In this example, create expression sets that execute the qualification rules on the personal loan product through the context definition. Create one expression set for agent-based qualification and another for customer community user-based qualification.

1. From the App Launcher, find and select Business Rules Engine.
2. From the navigation bar, select Expression Sets.
3. Click New.
4. Enter the expression set details:
    
     
    | Field | Value |
    | --- | --- |
    | Name | AAEProductQualification |
    | Usage Type | Product Qualification |
    | Context Definition | LendingProductDiscoveryContext |
5. Click Save.
6. To open the version in Expression Set Builder, from the Expression Set Versions area, click **AAEProductQualification** expression set.
7. Click the Add icon in the expression set builder canvas, and then select **Evaluate Qualification** element.
8. In Lookup Table Details, enter and select **ProductQualificationDT** decision table you created in the Create a Decision Table to Evaluate Product Qualifications topic.
    
    When you configured the Decision Table you selected input and output. Input values are listed as Input Parameters, output values are listed as Output Parameters.
9. Enter the input parameter element details.
10. Enter the output parameter element details.
11. In the expression set builder side bar, click the **Expression Set Properties** gear icon.
12. In the Rank field, enter the order that you want the qualification rule to execute.
13. In the expression set builder side bar, click the **Element Details** icon.
14. Select **Include in Output**.
15. Save and activate the expression set.
16. Complete the steps for SSEProductQualification to create the User (Person Account) Qualification Procedure Expression Set.
17. Enter the expression set details:
    
     
    | Field | Value |
    | --- | --- |
    | Name | SSEProductQualification |
    | Usage Type | Product Qualification |
    | Context Definition | LendingProductDiscoveryContext |

#### See Also

- [_Salesforce Help_: Create An Expression Set](https://help.salesforce.com/s/articleView?id=ind.build_your_expression_set.htm&type=5&language=en_US)
- [_Salesforce Help_: Expression Sets](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&type=5&language=en_US)
- [_Salesforce Help_: How to Create an Expression Set That Uses Context Definition](https://help.salesforce.com/s/articleView?id=ind.bre_example_expression_with_context_definition.htm&type=5&language=en_US)