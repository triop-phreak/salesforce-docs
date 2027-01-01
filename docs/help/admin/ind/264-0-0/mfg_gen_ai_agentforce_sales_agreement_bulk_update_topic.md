---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 553eadfaf5af9ddb2e9d26ba0badb22d46616fe376b79a26ca8355807bc4bbd4
title: "Subagent: Sales Agreement Bulk Update"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_sales_agreement_bulk_update_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_sales_agreement_bulk_update_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6fe58535b528fc4f8ae569dfafa869495d9df9ee278e81a5cf340a4e156e07b
description: Helps key account managers to define bulk update or filter criteria in natural language. Easily filter sales agreements based on various criteria such as account, product, or status to track progress, review updated agreements, and resolve any failed updates.
products:
  - Manufacturing
release: "264"
---
# Subagent: Sales Agreement Bulk Update

Helps key account managers to define bulk update or filter criteria in natural language. Easily filter sales agreements based on various criteria such as account, product, or status to track progress, review updated agreements, and resolve any failed updates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

Here’s how sales operations managers perform bulk update across multiple sales agreements by using the sales planning agent.

  
| User Input | Action Used | Agent Response |
| --- | --- | --- |
| “Show sales agreements for Product X where the products are classified as Eco-Friendly." | [Identify Record By Name](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&type=5&language=en_US), [Summarize Attribute Details for Sales Agreements](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_attribute_details.htm&type=5&language=en_US) | The agent finds 'Product X' using IdentifyRecordByName, adds a product attribute filter for ‘Product Classification is Eco-Friendly’ using SummarizeAttributeDetailsForSalesAgreements, and asks: “Would you like to apply additional filters such as Account, Status, or End Date?” |
| "No, bulk update the Planned Volume for agreements related to Product X." | [Identify Record By Name](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&type=5&language=en_US) | The agent confirms that Product X has been identified and asks: “What field would you like to update (e.g., PlannedQuantity), what is the operation (Increase By / Decrease By / Replace With), and by how much?” |
| "I want to increase it by 100%." | NA | The agent captures the operation and value, summarizes the update, and asks: “Would you like to proceed to Preview Mode to see the impacted agreements?” |
| "Yes, Preview." | [Perform Bulk Update for Sales Agreement Metrics](https://help.salesforce.com/s/articleView?id=ai.agent_ref_perform_bulk_update_for_sales_agreement_metrics.htm&type=5&language=en_US) (Preview Mode), [Query Records](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&type=5&language=en_US) | The agent displays the filtered list of the top 50 Sales Agreements, showing a 100% increase in Planned Volume for Product X with the attribute filter applied, and asks, 'Are you ready to proceed with the actual update?' |
| “No” | NA | The agent acknowledges and asks whether to modify the update criteria or cancel the operation. |
| “Yes” | [Perform Bulk Update for Sales Agreement Metrics](https://help.salesforce.com/s/articleView?id=ai.agent_ref_perform_bulk_update_for_sales_agreement_metrics.htm&type=5&language=en_US) , [Query Records](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&type=5&language=en_US) | The agent initiates the bulk update asynchronously and confirms: 'The request for actual update has been initiated. You will be notified once the update is complete.' |

## Examples of Utterances That Trigger This Topic

- “Show agreements for accounts with an annual revenue above $10M.”
- “Bulk update the ‘Planned Cost’ metric for all relevant agreements.”
- “Confirm and execute the bulk update for ‘Total Contract Value’.”
- “Show agreements where the negotiated price per unit is below $50.”

## Considerations and Guidelines

- Only authorized users such as key account managers with the necessary permissions in Salesforce Manufacturing Cloud can perform bulk updates.
- Users must have edit access to the Sales Agreements and related records, even if they are not the record owners.
- Fields targeted for bulk updates must be editable and used consistently across sales agreements.
- When you add the Sales Agreement Bulk Update subagent to another agent, create a custom variable named salesAgreementBulkUpdateRequestVariable with the data type Object in the agent template.
- Bulk update action is not available directly from the List View of Sales Agreements in the standard UI.
- Due to platform limitations, the agent displays only the top 50 filtered forecast records based on user defined criteria, not the full list. The displayed fields are predefined and can't be customized.
- When performing mass updates using the AI agent, the total number of Sales Agreement products can't exceed 450.