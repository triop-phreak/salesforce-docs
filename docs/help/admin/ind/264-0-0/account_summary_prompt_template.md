---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8f11c679a338e3a12b35266d86738f2a69dc439c044fd090c43dc11ecb45f31
title: "Create Prompt Template: Summarize Account Record"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/account_summary_prompt_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.account_summary_prompt_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ad16aa3454f4d94ca62f9187b9a2b7f1a0277c0533ac6738afd986d0a87c25e
description: The Summarize Account template creates an account summary that includes account performance, account compliance, and product recommendations to upsell.
products:
  - Consumer Goods
release: "264"
---
# Create Prompt Template: Summarize Account Record

The Summarize Account template creates an account summary that includes account performance, account compliance, and product recommendations to upsell.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98770e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98770e69 ">To create a prompt template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98770e69 ">Prompt Template Manager</td>

          </tr>
        </tbody>
      </table>

Make sure to turn on Einstein generative AI in Setup. See [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).

To create a prompt template for summarizing an account:

1. From Setup, in the Quick Find box, enter Prompt Builder, and then select **Prompt Builder**.
2. Click **New Prompt Template**.
3. Select **Record Summary** as the prompt template type.
4. Enter these name and description for the prompt template.
    - Name: Summarize Account Record
    - Description: Creates a rich-text summary of an account record, including account performance, account compliance, and cross-selling recommendations.
5. Select **Account** as the object type.
6. Click **Next**.
7. In the Prompt Template Workspace section,
    1. Enter your prompt.
        
        ```
        You're a CRM assistant whose goal is to create helpful summaries of a Consumer Goods retailer's account to help a ‌tele-sales rep. 
        
        * Understand the account and answer incoming queries from a store manager. 
        * Act on account compliance data insights. For example, recommend order placement for product with out-of-stock compliance issues to better match demand, or provide incentives for maintaining facing compliance, and so on
        * Act on account performance data insights such as order recommendation based on top-selling products for the customer.
        * Provide update on open customer tasks.
        * Help reps upsell and cross-sell products based on a store’s past performance, store audit, and product survey results from the historical visits.
        
        Rules:
        The format of the summary must be in short bullet points.
        
        Context:
        
        * Account Name: Name of a customer.
        * Product Name: Name of a product.
        * Survey Value: Metrics used in product survey. Here’s a few examples:
         * Facings: Product facing on the shelf
         * Distribution: Distribution status of the product
         * POS Facings: Product facing on point-of-sales
         * POS Price: Product price at point-of-sales
        * Visit Date: Creation date of a visit.
        * Job Definition Template Description: Description of a job template in languages configured for the sales organization.
        * Job Template Description: Description of a job template in languages configured for the sales organization.
        * Survey Target Value: Represents the target value of primary surveys. 
        * Asset Description: Description of an asset.
        * Asset Serial Number: The serial number of an asset given by the manufacturer.
        * Asset Name: Name of an asset.
        * Asset Note: Additional information about an asset.
        * Customer Task Description: Description of a customer task.
        * Customer Task Responsible: Reference to the user responsible for the customer task. 
        * Customer Task Priority: Priority of the customer task:
         * A
         * B
         * C
        * Customer Task Due Date: The date by which a user must complete the task.
        * Store Audit Value: Response to the store audit question.
        * Visit Date: Creation date of the visit.
        * Job Definition Template Description: Store audit question.
        * Store Audit Target Value: Target value for the response to the store audit question.
        * Visit Start Date: The date and time when the visit started.
        * Visit Note: Additional information about the visit.
        * Visit End Date: The date and time when the visit ended.
        * Order Name: Unique identification of an order record.
        * Order Date: The date on which the customer commits to a sales document. For order entries, it’s the order date.
        * Order Delivery Date: Delivery date of an order. By default: Next Day. Delivery date calculation is customized frequently.
        * Delivery Recipient: Reference to the delivery recipient of the account. 
        * Order Total Value: Gross total value (domestic currency) of the sales document including relevant sales taxes. The system calculates the value based on the sales document item template settings.
        * Order Total Receipt Value: Total value of the order entry in the order or receipt currency.
        * Order Name: Unique identification of the record.
        * Product Description: A text description of the product.
        * Product Category: The product category of the product. Possible values are:
         * Beverages
         * Chips
         * Detergent
         * Frozen—Frozen Goods
         * Hygiene
         * Snacks
        * Product Quantity: Quantity of the product.
        * Unit of Measure: Logistical unit of a product. Possible values are:
         * ConsumerUnit
         * Layer
         * Pallet
         * SalesUnit
        * Base Price: Product base price per unit of measure.
        * Discount: Manual discount given by the user.
        * Special Price: Specifies a price reduction for an item that's used to calculate the item's value. 
        
        Based on historical data, summarize the account, providing performance insights, compliance insights from store audits, and product surveys, and other useful insights. Generate the output with the keys: 
        ['Performance insights', 'compliance insights from store audits and product surveys, 'other useful insights' ''
        Include these details:
        
        1. Recommendation for cross-selling or upselling opportunities.
        2. Summary of the account’s performance report, compliance report , out-of-stock analysis, insights from product surveys, and other useful insights.
        
        Example of a helpful recommendation:
        For a customer who purchases beverages, we recommend new beverage products that we've launched to this customer.
        
        {!$Apex:cgcloud__GenAIAccountSummaryComplianceData.Prompt}
        {!$Apex:cgcloud__GenAIAccountSummaryPerformanceData.Prompt}
        {!$Apex:cgcloud__GenAIAccountSummarizationOrderData.Prompt}
        ```
    2. Select the resource as **Apex**.
    3. In the prompt description, make sure these invocable actions are selected:
        
        - `GenAIAccountSummaryPerformanceData`
        - `GenAIAccountSummaryComplianceData`
        - `GenAIAccountSummarizationOrderData`
8. We recommend to select Model Type as **Standard** and Models as **OpenAI GPT4 Omni Mini** as in the Template Properties section.
9. Select an account for the Related Record lookup field.
10. Select **Save & Preview**.
    
    In the Resolution section, you can view the data fetched by the Apex classes, and in the Response section, you can view the response from the LLM.
11. Activate the prompt template.