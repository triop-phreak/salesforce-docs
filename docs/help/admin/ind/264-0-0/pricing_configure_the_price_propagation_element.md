---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59e34eb2403fbf318159fb0bdf140a217e0245c3549563b0195688dfd6a39915
title: Configure the Price Propagation Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_configure_the_price_propagation_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_configure_the_price_propagation_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 262fd61dbb282ea3949bfb7841141f70ee3ef3ddb80fce8909344e1af8ed5c3f
description: Define the formulas and execution sequence for your hierarchical pricing logic by using the Price Propagation element.
products:
  - Revenue Cloud
release: "264"
---
# Configure the Price Propagation Element

Define the formulas and execution sequence for your hierarchical pricing logic by using the Price Propagation element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d242375e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242375e84 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242375e84 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

- Define a context definition that specifically supports the nested group hierarchy structure within your quotes (for example, Sales Transaction Context).
- Configure the necessary context mappings to link your pricing procedure to your data.

## Configure Propagation Rules and Nodes

1. Open an existing pricing procedure or [create a new one](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&language=en_US&type=5).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note If you're using an existing procedure, make sure it doesn't already contain a price propagation, derived price, or promotion element.
2. Click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_add_elements_icon.png) to add the Pricing Setting element, select **Enable Propagation**, and map your common variables (if not already configured).
3. In the Price Setting element, under Propagation Setting, select **Configure Propagation Rules**.
4. In the Configure Propagation Table window, select one of these options:
    
    - Configure a new table: Select this to define your nodes, joins, and formulas from scratch. Proceed with the steps below.
    - Select a template: Select the **Map sales SalesTransactionItem to SalesTransactionGroup** template. This template is based on the predefined Sales Transaction Context and automatically maps SalesTransactionItem records to the SalesTransactionGroup.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
    
    Important After you enable **Price Propagation** in **Pricing Settings**, configure the propagation table before you save the pricing procedure. If you skip this step, the save can fail with the error LookUpName isn’t a valid variable name.
5. Select **Add Nodes** and select these attributes.
    - SalesTransactionItem:
        - ItemDiscountPercentage
        - ListPrice
        - ItemUnitCost\_\_std
        - ItemNetTotalPrice
        - ItemTotalMarginAmount\_\_std
        - SalesTransactionItemGroup
    - SalesTransactionGroup:
        - GroupDiscount\_\_std
        - SummarySubtotal
        - GroupTotalMarginAmount\_\_std
        - GroupSource
6. Under Join Nodes, define the parent-child relationship between your data levels so the procedure knows how to propagate values.
    - Mapping Type: Parent-Child
    - Parent Key: GroupSource
    - Child Key: SalesTransactionItemGroup
    - Node Identifier: Select a unique identifier (like Line Item Tag) to track these calculations in the execution logs.
7. Select **Merge Attributes** and specify these attributes.
    - Attribute Name: Merged\_header\_1
    - Merged Condition: Not Null
    - Attribute 1: GroupTotalMargin\_std
    - Attribute 2: ItemTotalMargin\_std

## Define Logic for Horizontal Propagation

1. To define your pricing logic, select **Edit Attributes**.
2. Define your Horizontal Formulas for line-level calculations.
    1. Select the column you want to calculate (for example, Net Unit Price).
    2. Enter the formula (for example, UnitCost + MarginAmount).
    3. Enter a sequence number (for example, 1, 2) to tell the procedure which formula to run first.
    4. Configure the Use Zero for Null Values setting.
        
        - If enabled, null inputs are treated as 0 and the formula proceeds to the next step.
        - If disabled, any formula with a null argument is skipped.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note
        
        The Sequence field cannot be empty or negative, and two fields cannot share the same sequence number.
        
        The system does not auto-adjust sequences. If you change the sequence of one formula, you must manually update the sequence numbers for all other formulas to ensure the correct order.

## Define Logic for Ascending Propagation

1. Define your Ascending Propagation to roll up values to the parent.
    1. Create a merged attribute (for example, Merge Total Cost).
    2. Select the aggregation function Sum.
    3. Specify the child field to roll up ( for example, Sum(!Child.ItemTotalCost)).
    4. If needed, add up to three conditions to filter the child items included in the calculation (for example, SellingModelType = 'One Time'). All specified conditions must be met for a line item to be included. Items that don't match the criteria or contain null values in the specified fields are excluded from the rollup.
2. Save the propagation rules.

## Add the Price Propagation Element

1. Add the Price Propagation element.
2. Save and activate the procedure.