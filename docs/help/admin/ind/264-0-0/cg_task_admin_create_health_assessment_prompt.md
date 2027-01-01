---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d19e1afcaa35935ce4bedb3dbc1f0dd1ea22dec41b86845819ee1174b9ea0c11
title: Create a Health Assessment Prompt for Consumer Goods Cloud Managed Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_health_assessment_prompt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_health_assessment_prompt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 188b21eb91896f51d5af226d5088c76cbcd18eb727b6f5e84adff5949b393bb4
description: With the prompt template, create ‌a prompt that provides the health assessment of an account as a response. You can customize the prompt to show the highest-selling, lowest-selling products or the total revenue from all products. Activate the prompt that generates the performance summary on the Account page.
products:
  - Consumer Goods
release: "264"
---
# Create a Health Assessment Prompt for Consumer Goods Cloud Managed Accounts

With the prompt template, create ‌a prompt that provides the health assessment of an account as a response. You can customize the prompt to show the highest-selling, lowest-selling products or the total revenue from all products. Activate the prompt that generates the performance summary on the Account page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consider Goods Cloud, Agentforce for Consumer Goods and the <a href="https://help.salesforce.com/s/articleView?id=ind.cg_licenses_embeddedai.htm&amp;release=264.0.0&amp;type=5" title="To prepare your Salesforce org for the generative AI capabilities available in Consumer Goods Cloud, make sure you have the required licenses for your Salesforce org.">required add-ons</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90509e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90509e73 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90509e73 ">Prompt Template Manager</td>

          </tr>
        </tbody>
      </table>

Turn on Einstein generative AI in Setup. See [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).

Turn on Einstein generative AI in Retail Execution Settings from Setup. See [Enable Einstein Generative AI in Consumer Goods Cloud](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_org_pref_embedded_ai.htm&release=264.0.0&type=5 "Before you get started with generative AI, enable Einstein in Consumer Goods Cloud from the Setup page.").

To create a health assessment prompt:

1. In Setup, find and select **Einstein Generative AI**.
2. Select **Prompt Builder**, and then select **New Prompt Template**.
3. Select **Record Summary** as the prompt template type.
4. Enter the template name and description.
5. Select **Account** as the object.
6. Select **Next**.
7. In the Prompt Template Workspace section,
    1. Add a description to provide account summarization, analytics, or both.
    2. Select the resource as **Apex**.
    3. In the prompt description, select these invocable actions:
        
        - `GenAIAccountSummaryHealthAssessmentData`
        - `GenAIAccountSummaryComplianceData`
8. We recommend to select Model Type as **Standard** and Models as **OpenAI GPT4 Omni Mini** as in the Template Properties section.
9. Select an account for the Related Record lookup field.
10. Select **Save & Preview**.
    
    In the Resolution section, you can view the data fetched by the Apex classes, and in the Response section, you can view the response from the LLM.
11. Click **Activate**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example

Prompt Description

```
You are a CRM assistant whose goal is to create helpful health assessment for a consumer goods retailer account to help a Sales manager.

*  Understand customer feedback, store issues, and opportunities for improvement from sales reps' observations. 
*  Assess the condition and placement of in-store assets, ensuring promotional materials and displays are effectively utilized. 
*  Identify areas needing immediate attention, such as unresolved customer complaints or pending follow-ups, to improve customer satisfaction and store performance. 
*  Identify high-demand products and trends in ordering frequency to ensure adequate stock levels and optimize inventory.


Based on the historical data here
{!$Apex:cgcloud__GenAIAccountSummaryHealthAssessmentData.Prompt}
{!$Apex:cgcloud__GenAIAccountSummaryComplianceData.Prompt}
Provide a health assessment for the account. Generate the output with the keys: ['Sales Performance insights', 'Operational Insights, 'Customer Sentiment Analysis' , 'other useful insights', 'Follow-Up Action']
- Example of sales performance insights: total revenue, top/ bottom selling products, number of order placed by account
- Example of operational insights: compliance insights from store audit, product surveys, asset audit and overdue customer task.
- Customer Sentiment analysis:  refer to the below examples
 * Identify implicit issues or challenges that are not explicitly mentioned but can be inferred from the text data of visit notes, overdue customer task, Order delivery and invoice notes and asset notes.
* Example of implicit issues and challenges can be  "There's a recurring mention of timely response to queries in visit notes, which suggests they may have had past issues with communication or support responsiveness".
* Another implicit issue that can be derived from order delivery notes, such as “Five boxes of product arrived damaged. Customer requested replacements ASAP” or “Received incorrect items. Need to process return and correct shipment.” These frequent occurrences indicate potential problems like inadequate packaging, poor handling practices, or fulfillment errors. 
* Suggest follow up actions , Example of follow up actions is that sales manager can schedule visit with under performing accounts to address outstanding issues OR Offer incentives for out performing accounts such as bonuses, commissions, or special discounts on future purchases.

Context:

* Account Name: Name of the customer.
* Product Name: Name of the product.
* Visit Date: Creation date of the visit.
* Asset Description: Description of the asset.
* Asset Serial Number: The serial number of the asset given by the manufacturer.
* Asset Name: Name of the asset.
* Asset Note: Additional information about the asset.
* Customer Task Description: Description of a customer task.
* Customer Task Responsible: Reference to the user responsible for the customer task. 
* Customer Task Priority: Priority of the customer task:
    * A
    * B
    * C
* Customer Task Due Date: The date by which the user must complete the action.
* Visit Date: Creation date of the visit.
* Visit Note: Additional information about the visit.
* Visit End Date: The date and time when the visit ended.
* Order Name: Unique identification of the order record.
* Order Date: The date on which the customer commits to the sales document. For order entries, it’s the order date.
* Order Delivery Date: Delivery date of an order. By default: Next Day. Delivery date calculation is customized frequently.
* Delivery Recipient: Reference to the delivery recipient of the account. 
* Order Total Value: Gross total value (domestic currency) of the sales document including relevant sales taxes. The system calculates the value based on the sales document item template settings.
* Order Total Receipt Value: Total value of the order entry in the order or receipt currency.
* Order Name: Unique identification of the record.
* Order Delivery Notes
* Invoice Notes
* Product Description: A text description of the product.
* Product Category: Indicates the product category of the product. Possible values are:
    * Beverages
    * Chips
    * Detergent
    * Frozen—Frozen Goods
    * Hygiene
    * Snacks
* Product Brand: Indicates the brand of the Product. Possible values category Beverages are: 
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
* Special Price: Specifies a price reduction for an item that's used to calculate the item value. 


Rules:

* Format of the summary should be in bullet points.
```

#### See Also

- [Salesforce Help: Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_about.htm&type=5&language=en_US)