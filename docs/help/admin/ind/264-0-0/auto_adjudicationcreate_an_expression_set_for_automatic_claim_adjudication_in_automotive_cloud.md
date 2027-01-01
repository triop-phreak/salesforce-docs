---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12a7d26aba29697a487d1ba9f4da3a901628f36f00f450f22f2f294f06219cf7
title: Create an Expression Set for Automatic Claim Adjudication in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_adjudicationcreate_an_expression_set_for_automatic_claim_adjudication_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_adjudicationcreate_an_expression_set_for_automatic_claim_adjudication_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c36391ed5ed08a300126eb680cf65dae83fc3bf16b640a973520309740dbcc8c
description: Create a expression to design rules for claim validation and to process the warranty claims. Use expression sets in combination with lookup tables to perform complex lookups and calculations.
products:
  - Automotive
release: "264"
---
# Create an Expression Set for Automatic Claim Adjudication in Automotive Cloud

Create a expression to design rules for claim validation and to process the warranty claims. Use expression sets in combination with lookup tables to perform complex lookups and calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119822e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119822e63 ">To create, update, and delete expression sets: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119822e63 ">Rules Engine Designer </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119822e63 ">To use expression sets in Business Rules Engine: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119822e63 ">Rules Engine Runtime </td>

          </tr>
        </tbody>
      </table>

Based on how you want to pass claims data into the expression set, ensure that you create the required object and field aliases or activate the required context definition.

1. Create an expression set.
    1. From the App Launcher, find and select **Business Rules Engine**.
    2. Click the app navigation menu, and select **Expression Sets**.
    3. Click **New**.
    4. Enter a name for the expression set.
    5. For Usage Type, select **Warranty Claim**.
    6. For Context Definition, select **Claim Details**.
        
        See [Review the Claim Details Context Definition in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_adjudicationreview_the_claim_details_context_definition_in_automotive_cloud.htm&release=264.0.0&type=5 "Use the Claim Details context definition to effectively retrieve claims data spread across multiple objects and fields, and then consume the consolidated data in an expression set. The Claim Details context definition consists of a data structure for claims data, mappings to data sources, and context tags to enable consuming applications to use claims data.")
    7. Save your work.
2. Add rules to your expression set version.
    1. On the record page of your new expression set, on the Related tab, click the action menu for the expression set version, and select **Open in Expression Set Builder**.
    2. Define the resources for the inputs, outputs, and values used by and passed between the steps of the expression set.
    3. To process a warranty claim in the expression set, add the Claim Validation element, and specify the resources for its parameters.
        
        See [Review the Claim Validation Business Element in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_adjudicationreview_the_claim_validation_business_element_in_automotive_cloud.htm&release=264.0.0&type=5 "Use the Claim Validation element along with other elements in an expression set to build a comprehensive set of business rules that validate claims. The Claim Validation element uses the ID of a claim record to process the claim and specifies if the claim is approved. If the claim isn’t approved, the business element lists the products that aren’t covered under a warranty.").
3. Add other step elements as appropriate.
    
    See [Step Elements in Expression Sets](https://help.salesforce.com/s/articleView?id=ind.step_elements_in_expression_sets.htm&type=5&language=en_US).
4. To supply data to your expression set, specify the source field aliases, context tags, or a mix of both in the step elements.
5. To ensure that your expression set is working as expected, simulate the expression set with test values.
6. Save your work and activate the expression set version.

To invoke the expression set, use Omnistudio, Flow Builder, or other custom tools.