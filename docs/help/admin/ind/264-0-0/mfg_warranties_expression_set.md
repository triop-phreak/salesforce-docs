---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29b791fc4fb490fe28ea3f8bcb8271c1e48c42b17ec5b6306f669791d25cbd36
title: Create an Expression Set for Your Warranty Claim Adjudication Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_expression_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_expression_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d623981ba3a8a72a483468339a6059ed4606449018e8fc8b35d0d3a1011a370c
description: Define the rules to process the warranty claims in an expression set. Use expression sets in combination with lookup tables to perform complex lookups and calculations.
products:
  - Manufacturing
release: "264"
---
# Create an Expression Set for Your Warranty Claim Adjudication Process

Define the rules to process the warranty claims in an expression set. Use expression sets in combination with lookup tables to perform complex lookups and calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106121e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106121e63 ">To create, update, and delete expression sets: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106121e63 ">Rules Engine Designer </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106121e63 ">To use expression sets in Business Rules Engine: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106121e63 ">Rules Engine Runtime </td>

          </tr>
        </tbody>
      </table>

Based on how you want to pass claims data into the expression set, ensure that you create the required object and field aliases or activate the required context definition.

You can add step elements to define the rules to validate warranty claims. For example, you validate a claim against these details from warranty claim records.

- Products or their components, such as products, product families, assets, or product-related materials
- Existing warranty coverages, such as the asset warranties related to an asset
- Entitlements offered by existing warranties, such as labor covered, parts covered, and expenses covered in warranty terms or warranty term coverages
- Duration of existing warranties, such as the duration of the asset warranties, warranty terms, and warranty term coverages
- Significant dates, such as the repair date and fault date of the claim item
- Condition of the asset, such as its usage, causal part, and fault code
- Claimed amount for expenses, labor services, or part replacements

1. Create an expression set.
    1. From the App Launcher, find and select **Business Rules Engine**.
    2. Click the app navigation menu, and select **Expression Sets**.
    3. Click **New**.
    4. Enter a name for the expression set.
    5. For Usage Type, select **Warranty Claim**.
    6. For Context Definition, select **Claim Details**.
        
        See [Context Definition for Warranty Claims Adjudication Processes](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_context_definition.htm&release=264.0.0&type=5 "Warranty Lifecycle Management has a predefined context definition called Claim Details that enables the efficient retrieval and consumption of warranty claims data in various applications. The Claim Details context definition consists of a data structure for claims data, mappings to data sources, and context tags to enable consuming applications to use claims data.")
    7. Save your work.
2. Add rules to your expression set version.
    1. On the record page of your new expression set, on the Related tab, click the action menu for the expression set version, and select **Open in Expression Set Builder**.
    2. Define the resources for the inputs, outputs, and values used by and passed between the steps of the expression set.
    3. To process a warranty claim in the expression set, add the Claim Validation elements.
        
        See [Claim Validation Element in Expression Sets](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_business_element.htm&release=264.0.0&type=5 "Add the Claim Validation business element to an expression set to validate a warranty claim against the business rules in the expression set. The business element uses the ID of a claim record to process the claim and specifies if the claim is approved. If the claim isn’t approved, the business element specifies the products that aren’t covered under a warranty. Use the element with other meaningful elements in the expression set to build a comprehensive warranty claim adjudication process.").
    4. To conditionally filter and iterate over different Claim Coverage Payment Detail records associated with a Claim record, add the List Group element. Add other elements to the list group to perform further operations on the filtered records.
        
        See [List Group and List Filter](https://help.salesforce.com/s/articleView?id=ind.bre_list_filters_and_list_groups_elements.htm&type=5&language=en_US) .
    5. Add other step elements as appropriate.
        
        See [Step Elements in Expression Sets](https://help.salesforce.com/s/articleView?id=ind.step_elements_in_expression_sets.htm&type=5&language=en_US).
    6. To supply data to your expression set, specify the source field aliases, context tags, or a mix of both in the step elements.
    7. To ensure that your expression set is working as expected, simulate the expression set with test values.
    8. Save your work and activate the expression set version.

Build a process by using Flow Builder, OmniStudio components, or custom tools to invoke the expression set.