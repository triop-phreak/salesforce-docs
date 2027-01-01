---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22b9f7a78865288142b890f09909b7406937abf38aa4a0b0a0c9d5dbf063d957
title: Configure Your Pricing Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_configure_pricing_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56c25e53d1bf8f1d3b248dfd5b2f6d2464efa5152ac8f02b7485430de6800061
description: Assemble a pricing procedure using pricing elements and ensure accurate pricing for your products.
products:
  - Revenue Cloud
release: "264"
---
# Configure Your Pricing Procedure

Assemble a pricing procedure using pricing elements and ensure accurate pricing for your products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81928e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81928e84 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81928e84 ">Salesforce Pricing Design Time User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81928e84 ">To use pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81928e84 ">Salesforce Pricing Run Time User</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

- Before building pricing procedures, ensure that you have added decision tables, enabled context definitions on your Salesforce org, set up a product selling model, and added products to a price book.
- For pricing procedures created before Winter '27, Salesforce Pricing assigns Revenue Cloud as the default subtype.
- When you create or clone a pricing procedure, the Subtype field shows only the clouds that match your active org licenses.

## Create a Pricing Procedure

When you create a pricing procedure, the initial version is a blank and ready-to-use template. To perform pricing calculations, you must add pricing elements and call the appropriate decision tables. The Subtype field identifies which cloud a procedure belongs to - such as Revenue Cloud, Life Sciences Cloud, Commerce, or Insurance. Each cloud can implement its own functionality and validations for procedures of that subtype. Element lookups show decision tables from all pricing recipes assigned to that procedure's subtype.

1. From App Launcher, find and select **Pricing Procedures**.
2. Click **New**.
3. Specify these details.
    1. Enter a name and then press Tab to autopopulate the API Name.
    2. Select **Pricing** as the usage type.
    3. Select a usage subtype.
        
        The dropdown only shows the subtypes available based on your org's licenses. You can change the subtype when cloning the procedure, but not while editing it.
    4. Associate the pricing procedure with a context definition.
        
        For the purposes of all our examples, we've used the SalesTransactionContext context definition.
4. Save your changes.
5. On the Details tab, in the Pricing Procedure Versions section, click the pricing procedure version that you want to work on.
    
    The Pricing Procedure Builder opens as a new tab.
6. Click ![Add Pricing element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_add_elements_icon.png), and select a pricing element from the list.
7. In the Lookup Table Details field, select the decision table and enter the values.
8. Depending on whether you want to show or hide the pricing information in the Waterfall view, select or deselect the price waterfall view for your element.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
    
    Important
    
    The Exclude Price Waterfall option isn't supported by Quotes in Revenue Cloud.
    
    You can't exclude price waterfall for the Pricing Setting, Aggregate Price, Price Tracking, Stop Pricing, and Discovery Procedure elements.
9. Select the profiles that can see the pricing information in Waterfall view after simulation.
10. Click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_edit_page_icon.png), and enter 1 as the rank number.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note When more than one enabled version matches a pricing procedure, choose the version with the highest rank. For example, if two enabled versions have rank values set to 1 and 2, choose the version with rank 2.
11. Click ![Element Details icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png), select **Include in Output**.
12. Save your procedure.

## Store and Reuse Values with Local List Variables

A local list variable stores a calculated value from one pricing element so you can reuse it in a another element, without creating a context tag or constant. Local list variables are a separate category from context tags, constants, and the older variables resource type. You create it directly inside Pricing Procedure Builder, as you build your procedure.

1. In Pricing Procedure Builder canvas, click **Resource Manager** to expand the side panel and click **Add Resource**.
2. In the Add New Resource dialog, select **Local List Variable** as the Resource Type.
3. Select a variable type:
    1. Node: Restricts the variable's scope to a specific structural node, such as the main Sales Transaction node.
    2. Attribute: Scopes the variable to a specific child field or object attribute, such as a field on a Sales Transaction Item or Sales Transaction Group node beneath your selected parent.
4. Select a Parent Node, for example - SalesTransactionItem and enter a Resource Name.
5. Click **Done**, or **Done And New** to keep creating more local list variables.
6. In a pricing element, map the local list variable to an output field. This initializes variable's value during execution.
7. In a subsequent pricing element, map the same local list variable to an input field to reuse its stored value.

## Key Configuration Considerations

1. The **Include in Output** checkbox controls whether the procedure includes an element's variables in the final response. You must select this for at least one element to ensure the procedure returns data for downstream processing.
2. Users map both Effective From and Effective To variables to the same EffectiveFrom tag for one-time products like laptops. Conversely, subscription-based products require distinct mappings to account for specific service durations.
3. The **Pricing Setting** element automatically maps standard variables like Net Unit Price and Subtotal by default. You only need to map these variables manually when you intend to override the system’s default values.
4. Don't activate a pricing procedure immediately after you modify its associated decision tables. To prevent the procedure from deploying with outdated metadata, make a minor change to the pricing procedure, save it again, and then activate it.
5. Map your local list variable as an output in a preceding element before referencing it as an input in a downstream element. If a pricing element references a variable as an input before an element initializes it, the pricing engine resolves the variable value to null.
6. The pricing engine does not support passing local list variables as inputs or initializing them externally via JSON payloads. They remain strictly local to the procedure execution context.
7. Standard actions like renaming and modifying the variable's data type are not supported at any time. Data types can only be deleted. Deleting a local list variable automatically clears all its active mappings throughout the pricing procedure version to prevent reference errors.
8. The system does not support local list variables within the Map Line Item element or the Propagation element.
9. Local list variables migrate automatically when you deploy or migrate pricing procedures across Salesforce orgs, eliminating manual recreation steps in target orgs.
10. When a pricing procedure changes the ProductSellingModel or PriceBookEntry context tag on a newly added quote line item, Salesforce Pricing saves that change to the line item.
11. After you add a product to a quote, you can’t change the line item’s product selling model. To use a different product selling model, delete the quote line item, and then add the product again with a different buying option.
12. The default pricing procedure sets InputUnitPrice from the looked-up list price only when InputUnitPrice is empty (Is Null). If a price is already sent with the quote line, that price takes precedence over the list price.

## Refresh Your Decision Tables

We recommend refreshing your decision tables to ensure that the latest pricing data is available.

1. To refresh your decision table, from Setup, in the Quick Find box, search for and select **Decision Tables**.
2. Select the appropriate decision table. For example, select the **Volume Discount Entries** decision table if you’ve made changes to price adjustment tier records.
3. Click **Refresh**.

## Validate Your Decision Tables

Next, verify if the decision able has been refreshed and has the latest pricing data.

1. From the App Launcher, search for and open **Lookup Tables**.
2. Find and select **Volume Discount Entries**.
3. You can either check the Last Refreshed Date or you can search for the newly created price adjustment tier records.