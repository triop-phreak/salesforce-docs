---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a26728c4492dbd27c7641c8d1d5f4d6df87ccb1ae9c21fbd76cbb34886a98d5f
title: Customer Service Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_agentforce_customer_service_assistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_agentforce_customer_service_assistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 914775f56448c1ffdb2def10a2d069407d5beb74bbb020013407a710a077e7bc
description: Telesales reps use Agentforce to manage daily customer tasks, such as giving account information, suggesting products to stock and promotions to run, and creating visits.
products:
  - Consumer Goods
release: "264"
---
# Customer Service Assistance

Telesales reps use Agentforce to manage daily customer tasks, such as giving account information, suggesting products to stock and promotions to run, and creating visits.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Make sure you review the available resources for [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US) and [Agentforce](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm&type=5&language=en_US) before you implement Agentforce for your company as per your requirements.

The user interface of this product is available in English only and may not be fully supported in other languages.

Work with your Salesforce representative to ensure the licenses and permissions required to work with Agentforce are available in your org.

When talking to a customer, telesales reps can use Agentforce from the desktop app to get a summary of the related account and give prompt replies. As an effort to build a stronger connection with the customer, with the help of agents, telesales reps can proactively suggest products that the customer can stock and promotions they can run. Additionally, telesales reps can schedule or manage visits of an account during calls with store managers.

- **[Configure Retail Execution Invocable Actions](https://help.salesforce.com/s/articleView?id=ind.retail_configure_settings_for_invocable_actions_agentforce.htm&release=264.0.0&type=5)**  
    Configure the custom system settings for Apex variables in the out-of-the-box Apex classes shipped with the Consumer Goods Cloud managed package. These settings determine the number of records fetched from the objects and are used by the prompts in the Agent. Perform this task only if you want to modify the default configurations for the variables in the invocable actions.
- **[Create a Customer Service Assistance Agent in Retail Execution](https://help.salesforce.com/s/articleView?id=ind.retail_agentforce_create_agent_prerequisite.htm&release=264.0.0&type=5)**  
    Use the standard Employee Agent template to create a Customer Service Assistance agent in Retail Execution. After the agent is created, you can create actions and topics to configure it for the needed use case.
- **[Use case: Summarizing Account Records](https://help.salesforce.com/s/articleView?id=ind.account_summary_agent.htm&release=264.0.0&type=5)**  
    Using the Summarize Account Record action and Account Summary topic, a telesales rep can get the account details of a customer when talking to then.
- **[Use case: Providing Upselling Assistance](https://help.salesforce.com/s/articleView?id=ind.provide_upselling_assistance_agent.htm&release=264.0.0&type=5)**  
    Using the Recommend Products to Upsell action and Product Recommendations topic, a telesales reps can upselling recommendations while they're taking orders. The recommendation are based on the insights from historical visit and order data, and includes the top 10 products, and sales pitch for each of the products.
- **[Use case: Visit Management](https://help.salesforce.com/s/articleView?id=ind.visit_management_skills.htm&release=264.0.0&type=5)**  
    Using the Schedule Visit action and Visit Management topic, telesales reps can schedule and manage visits for an account while talking to a customer.
- **[Work with Your Customer Service Assistance Agent](https://help.salesforce.com/s/articleView?id=ind.customer_service_assistance_service_console.htm&release=264.0.0&type=5)**  
    When serving an account, telesales reps can leverage all Agentforce for Consumer Goods use cases from the desktop app.

#### See Also

- [Salesforce Help: Considerations for Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&language=en_US)