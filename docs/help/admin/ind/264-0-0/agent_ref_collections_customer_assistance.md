---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14466fa26a152b8dcd22abb09375649f684cc965af026ebecf222cefb7ce3bf0
title: Collections and Recovery Assistance for Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/agent_ref_collections_customer_assistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_customer_assistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b321327cfc1669f94361ea0cded292aeb804b659d09d6a784b4e2565485abcbe
description: Collections and Recovery Customer Assistance is a prebuilt Agentforce Service Agent template. Create an agent by using this template. This agent authenticates customers to protect data from unauthorized access, and assists them with tasks, such as find collection plan details, answer general Collections related questions, create payment extension requests, and update representative contact for a collection plan.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Collections and Recovery Assistance for Customers

Collections and Recovery Customer Assistance is a prebuilt Agentforce Service Agent template. Create an agent by using this template. This agent authenticates customers to protect data from unauthorized access, and assists them with tasks, such as find collection plan details, answer general Collections related questions, create payment extension requests, and update representative contact for a collection plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections and Recovery Assistance both for employees and customers. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

When you create an agent by using the Collections and Recovery Customer Assistance template, it includes these actions and associated reference action types.

   
| Agent Action | Reference Action Type & Name | Description | Customization Option |
| --- | --- | --- | --- |
| [Send Email with Verification Code](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_send_email_verification_code.htm&language=en_US) | Flow: Send Verification Code | Send a verification code to the customer’s email to verify their identity. The action requires the customer’s username or email as input. If the email is valid, a verification code is sent to the customer. | You can customize this flow to match your business requirements. However, don’t modify the input and output parameters and their data types to ensure its compatibility with the relevant action. |
| [Verify Customer](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_verify_customer.htm&language=en_US) | Flow: Verify Customer | Verifies the customer’s identity based on the one-time passcode (OTP) generated and emailed by the Send Email with Verification Code action. If the user verification is successful, it shows the verified user or contact ID, which is used in filters and as input to other actions. If the verification is unsuccessful, it prompts the user to try again. | You can customize this flow to match your business requirements. However, don’t modify the input and output parameters and their data types to ensure its compatibility with the relevant action. |
| [Get Collection Plan Details by Name](https://help.salesforce.com/s/articleView?id=ai.agent_ref_collections_get_collection_plan_details_customer.htm&language=en_US) | Flow: Get Collection Plan Details by Name | Gets collection plan record details by using the collection plan name, and verifies if it's related to the querying customer. If related, returns the collection plan details in a formatted string format. | You can customize this flow to match your business requirements. However, don’t modify the input and output parameters and their data types to ensure its compatibility with the relevant action. |
| [Get Collection Plans for Related Contact and Parties](https://help.salesforce.com/s/articleView?id=ai.agent_ref_collections_get_collection_plans_customer.htm&language=en_US) | Flow: Get Collection Plans for Related Contact and Parties | Gets the specified number of collection plans associated with a customer’s contact. If necessary, it checks linked financial accounts for additional collection plans until the limit is reached, compiles the details, and returns them to the customer. | You can customize this flow to match your business requirements. However, don’t modify the input and output parameters and their data types to ensure its compatibility with the relevant action. |
| [Answer Collections Queries](https://help.salesforce.com/s/articleView?id=ai.agent_ref_collections_answer_general_queries_customer.htm&language=en_US) | Prompt: Answer Collections Queries | Answers general collection-related questions from customers by using the Agentforce data library. | You can create a version of the prompt template, and customize it to match your business requirements. |
| [Create Payment Extension Requests](https://help.salesforce.com/s/articleView?id=ai.agent_ref_collections_create_ptp_customer.htm&language=en_US) | Flow: Create Payment Extension for Customers | Gathers the payment commitment details from a customer and creates a payment schedule and payment schedule item records, and sends an email to the customer with the promised payment details. | You can customize this flow to match your business requirements. However, don’t modify the input and output parameters and their data types to ensure its compatibility with the relevant action. |
| [Update Representative Contact for Collection Plan](https://help.salesforce.com/s/articleView?id=ai.agent_ref_collections_update_legal_rep_details_customer.htm&language=en_US) | Flow: Update Representative Contact for Collections | Interacts with customers to gather their representative’s details. This representative helps the customer with issues, such as signing papers, making decisions, or representing the customer. If there’s no representative contact associated with the plan, creates a contact for the representative and adds it to the collection plan. | You can customize this flow to match your business requirements. However, don’t modify the input and output parameters and their data types to ensure its compatibility with the relevant action. |

- **[Set Up Collections and Recovery Assistance for Customers](https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_setup_customer_assistance.htm&release=264.0.0&type=5)**  
    Collections and Recovery Customer Assistance is a prebuilt Agentforce Service Agent template. Use this template to create an agent, and keep the considerations in mind before proceeding.
- **[Considerations for Collections and Recovery Assistance for Customers](https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_customer_assistance_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when using the Collections and Recovery Customer Assistance template to create a collections agent.
- **[Collections and Recovery Customer Assistance Subagent Reference](https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_customer_assistance_topics.htm&release=264.0.0&type=5)**  
    The Collections and Recovery Customer Assistance template includes a set of subagents available out of the box in the asset library.