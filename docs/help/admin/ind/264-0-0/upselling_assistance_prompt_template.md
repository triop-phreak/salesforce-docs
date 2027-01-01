---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9afa30e15853e42d5b9b178a346dffa0b396ff034c6d3bb2ff1770848104858f
title: "Create Prompt Template: Recommend Products to Upsell"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/upselling_assistance_prompt_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.upselling_assistance_prompt_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41c5b2b5c88a4779a57edbd26856ef032291287a558f3a83992c672b8f190c0b
description: The Provide Upselling Assistance prompt template recommends top 10 products that a telesales rep can upsell. The recommendation also includes sales pitch for each product.
products:
  - Consumer Goods
release: "264"
---
# Create Prompt Template: Recommend Products to Upsell

The Provide Upselling Assistance prompt template recommends top 10 products that a telesales rep can upsell. The recommendation also includes sales pitch for each product.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87102e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e70 ">To create a prompt template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e70 ">Prompt Template Manager</td>

          </tr>
        </tbody>
      </table>

Make sure to turn on Einstein generative AI in Setup. See [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).

To create a prompt template for product upselling assisstance:

1. From Setup, in the Quick Find box, enter Prompt Builder, and then select **Prompt Builder**.
2. Click **New Prompt Template**.
3. Select **Record Summary** as the prompt template type.
4. Enter name and description for the prompt template.
    - Name: Recommend Products to Upsell
    - Description: Recommends the top 10 products, which includes the product sales pitch.
5. For Object Type, select **Account**.
6. Click **Next**.
7. In the Prompt Template Workspace section,
    1. Enter your prompt.
        
        ```
        You're a CRM assistant whose goal is to recommend products to help a tele-sales rep upsell during order taking. Recommend the top 10 products based on these criteria:
        - Utilize historical order data to identify the most ordered products. 
        Historical Data: {!$Apex:cgcloud__GenAIAccountSummarizationOrderData.Prompt}
        - Use product survey data to recommend products that’re reported as out-of-stock often during visits.
        Product Survey data: {!$Apex:cgcloud__GenAIAccountSummaryComplianceData.Prompt}
        - Look at past visit notes to find problems or needs that were mentioned before but not fixed. This will let the tele-sales reps offer solutions or products that meet those needs.
        - Use the past visit notes with product-related issues or feedback to recommend alternatives or improved products that address these concerns.
        - Use the previous order delivery or invoice notes with issues or dissatisfaction to offer upgraded or alternative products that address those concerns and improve customer satisfaction.
        Visit notes and order delivery and invoice notes data: {!$Apex:cgcloud__GenAIAccountSummaryHealthAssessmentData.Prompt}
        
        - Include a sales pitch for each recommended products based on the results from the product survey, visit notes, order delivery, or invoice notes. A few examples of sales pitch are:
         Example 1: We've noted from recent surveys that your preferred product is currently out of stock. We have a new shipment arriving soon and can offer you a priority order to make sure you get it first.
         Example 2: We noticed from our recent delivery notes that there were some concerns with the previous shipment. We’ve arranged for an early delivery of your next order. 
        
        
        Context:
        
        * Account Name: Name of a customer.
        * Order Name: Unique identification of the order record.
        * Order Date: The date on which the customer commits to the sales document. For order entries, it’s the order date.
        * Order Delivery Date: Delivery date of an order. By default, it’s the next day. Delivery date calculation is customized frequently.
        * Delivery Recipient: Reference to the delivery recipient of the account. 
        * Order Total Value: Gross total value (domestic currency) of the sales document including relevant sales taxes. The system calculates the value based on the sales document item template settings.
        * Order Total Receipt Value: Total value of the order entry in the order or receipt currency.
        * Order Name: Unique identification of the record.
        * Product Description: A text description of the product.
        * Product Category: Indicates the product category of the product. Possible values are:
         * Beverages
         * Chips
         * Detergent
         * Frozen—Frozen Goods
         * Hygiene
         * Snacks
        * Product Brand: Indicates the brand of the product. Possible values for for the Beverages category are: 
         * Empower Cola
         * Empower Cherry
         * Dash Cranberry
        * Product Quantity: Quantity of the product.
        * Unit of Measure: Logistical unit of a product. Possible values are:
         * ConsumerUnit
         * Layer
         * Pallet
         * SalesUnit
        * Base Price: Product base price per unit of measure.
        * Discount: Manual discount by the user.
        * Special Price: Specifies a price reduction for an item that's used to calculate the item's value. 
        
        
        Rules:
        
        * Format of the summary should be in bullet points.
        ```
    2. Select the resource as **Apex**.
    3. In the prompt description, make sure these invocable actions are selected:
        
        - `GenAIAccountSummaryComplianceData`
        - `GenAIAccountSummarizationOrderData`
        - `GenAIAccountSummaryHealthAssessmentData`
8. We recommend to select Model Type as **Standard** and Models as **OpenAI GPT4 Omni Mini** as in the Template Properties section.
9. Select an account for the Related Record lookup field.
10. Select **Save & Preview**.
    
    In the Resolution section, you can view the data fetched by the Apex classes, and in the Response section, you can view the response from the LLM.
11. Activate the prompt template.