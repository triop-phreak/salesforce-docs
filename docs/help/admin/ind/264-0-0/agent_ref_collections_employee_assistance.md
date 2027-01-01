---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7db0439e77e16de8d14cde9696261d983a1da34c648b557a1cac2599c7e3eb6c
title: Collections and Recovery Assistance for Employees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/agent_ref_collections_employee_assistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_employee_assistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f885dd3e377c1d635b8c561875c3bc51c520271e37dd7017580ffb8d1d4f2b4
description: Create an agent by using the Collections and Recovery Assistance template. This agent can efficiently create promise-to-pay agreements, capture interaction outcomes and next steps, generate and send a payment link, compile a call script, and generate case and case proceeding records.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Collections and Recovery Assistance for Employees

Create an agent by using the Collections and Recovery Assistance template. This agent can efficiently create promise-to-pay agreements, capture interaction outcomes and next steps, generate and send a payment link, compile a call script, and generate case and case proceeding records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections and Recovery Assistance both for employees and customers. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

When you create an agent by using the Collections and Recovery Assistance template, it includes these actions and associated reference action types.

   
| Agent Action | Reference Action Type & Name | Description | Customization Option |
| --- | --- | --- | --- |
| [Compile Script for Next Call Based on Previous Collections Interactions](https://help.salesforce.com/s/articleView?id=ai.agent_ref_collections_compile_script.htm&language=en_US) | Prompt: Summarize Previous Collections Interactions and Compile Script for Next Call | Compiles a call script for collections specialists for their next customer conversation. | You can create a version of the template, and customize it to match your business requirements. |
| [Create Promise to Pay](https://help.salesforce.com/s/articleView?id=ai.agent_ref_collections_create_ptp.htm&language=en_US) | Flow: Create Promise to Pay from Assistant Action | Creates a payment schedule and payment schedule item records according to the payment commitment details received from a customer. Sends an email to the user with the promised payment details. | You can customize this flow to match your business requirements. However, don’t modify the input and output parameters and their data types to ensure its compatibility with the relevant action. |
| [Create Case and Related Case Proceeding Records](https://help.salesforce.com/s/articleView?id=ai.agent_ref_collections_create_case.htm&language=en_US) | Flow: Collections: Create Case and Related Case Proceeding Records | Creates a case for the collection plan by using the details provided by the user. If the case type is Legal, the flow verifies if the case is eligible for legal proceedings. If it does, then it creates the related case proceeding and case proceeding participant records. | You can customize this flow to match your business requirements. However, don’t modify the input and output parameters and their data types to ensure its compatibility with the relevant action. |
| [Generate and Send Payment Link](https://help.salesforce.com/s/articleView?id=ai.agent_ref_collections_payment_link.htm&language=en_US) | Flow: Generate and Send Payment Link from Assistant Action | Creates a payment link by using the payment details provided by the user. If an email ID is available, sends an email to the borrower with the payment link details. Otherwise, shows the payment link details to the user who triggered the action. | You can customize this flow to match your business requirements. However, don’t modify the input and output parameters and their data types to ensure its compatibility with the relevant action. |
| [Get Payment Method Sets for Merchant Account](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_accountplanobjmeas.htm&language=en_US) | Flow: Get Payment Method Sets for Merchant Account | Gets a list of payment methods that are available to a merchant's customer during checkout. | You can customize this flow to match your business requirements. However, don’t modify the input and output parameters and their data types to ensure its compatibility with the relevant action. |

## Explore and Learn

Watch this video to understand how you can use Collections and Recovery Assistance for Employees.

If you aren’t able to watch the video in full screen, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-collections-264-0-0-production-enus/c873fa26-14f1-4013-9662-5777288f330f/financial_services/images/play_btn.png)Collections and Recovery Assistance for Employees](https://salesforce.vidyard.com/watch/YAWQqeYvbZSyJ5d7G8NF8g).

- **[Set Up Collections and Recovery Assistance for Employees](https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_setup.htm&release=264.0.0&type=5)**  
    Collections and Recovery Assistance is a prebuilt Agentforce Employee Agent template. Use this template to create an agent, and keep the considerations in mind before proceeding.
- **[Considerations for Collections and Recovery Assistance for Employees](https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when using the Collections and Recovery Assistance template to create a collections agent.
- **[Collections and Recovery Assistance Subagent Reference](https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_topics.htm&release=264.0.0&type=5)**  
    The Collections and Recovery Assistance template includes a set of subagents available out of the box in the asset library.