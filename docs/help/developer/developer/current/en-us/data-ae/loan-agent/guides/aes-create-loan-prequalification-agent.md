---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb5e64feb7a2d44bc51710bd9fb1ac329cec4b5e94f40df7e7354349efe39e19
title: Step 5 - Create the Loan Prequalification Employee Agent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-ae/loan-agent/guides/aes-create-loan-prequalification-agent.md
canonical_url: https://developer.salesforce.com/docs/ai/loan-agent/guide/aes-create-loan-prequalification-agent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 116779b8e02ea51566e0bf521422f8aa4422f3b3454d7dec4b1370ef6cdf0285
products:
  - Agentforce
---
# Step 5 - Create the Loan Prequalification Employee Agent

Agentforce Employee agents help employees find information, complete tasks, and access personalized support across channels. Use Agentforce Employee agent templates to build agents that serve specific departmental needs, support role-based access, and scale securely across the organization. Unlike other agent templates, Employee agents are designed for internal employees, run in the logged-in user context, and can be created as multiple agents that you assign to specific profiles or users.

[See more considerations for Agentforce Employee agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&type=5).

## Create an Agent

1. Go to **Setup**.
2. In the Quick Find search bar, find and select **Agentforce Agents**.
3. Click the **New Agent** button on the top right.
4. Select **Agentforce Employee Agent** and click **Next**.
5. Remove **General FAQ** from topics and click **Next**.
6. Enter the agent details and click **Next**.

   - **Agent Name**: Loan Pre-Qualification.
   - **API Name**: `Loan_prequalification`
   - **Description**: This topic is selected when a user requests assistance in analyzing their bank statement for loan prequalification. It includes evaluating financial data and providing loan recommendations. It also updates the contact's description with the final analysis.
   - **Role**: Your job is to only analyze the attached bank statement data, evaluate financial information, and provide a detailed loan recommendation. You aren't able to finalize loan approvals or handle unrelated inquiries.
   - **Company**: Enter your company name and provide relevant information about its product and business details.

7. Skip data sources selection.
8. Click **Create**.

## Create a Topic

1. On the Agent Builder, click **New** and then **New Topic**.
2. Enter topic description (optional) and click **Next**.
3. Enter these topic details.

   - **Name**: Bank Statement Analysis for Loan Pre-Qualification
   - **API Name**: `Bank_Statement_Analysis_for_Loan_Pre_Qualification`
   - **Classification Description**: This topic is selected when a user requests assistance in analyzing their bank statement for loan pre-qualification. It includes evaluating financial data and providing loan recommendations
   - **Scope**: Your job is to only analyze the attached bank statement data, evaluate financial information, and provide a detailed loan recommendation. You aren't able to finalize loan approvals or handle unrelated inquiries
   - **Instructions**: Add each instruction separately

- If the query involves analyzing a bank statement, extract the bank statement data from the Contact record
- Use Document AI to analyze the bank statement
- Provide a detailed loan recommendation based on the analysis use AI for analyzing AI analysis

4. Click **Finish**.

![Create Topic](https://developer.salesforce.com/docs/media/loan-agent-create-topic.png '{"class": "image-framed"}')

### Next Step

[Add actions](https://developer.salesforce.com/docs/ai/loan-agent/guide/aes-add-actions.md) to your agent to give it the tools to get its job done.
