---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75744ef87297e536f80d39174f26fbb3b081aa4f66060e9c3ba612d03feca225
title: Set Up the Job Recommendation Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_the_job_recommendation_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_the_job_recommendation_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba2ba4cbde524c8368326891ab4d2a946d90d6bdbff7105f6c5595619688befb
description: Create the agent from the template, assign user access, and deploy it to your Experience Cloud site.
products:
  - Public Sector
release: "264"
---
# Set Up the Job Recommendation Agent

Create the agent from the template, assign user access, and deploy it to your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Create and Activate the Agent

1. From Setup, in the Quick Find box, enter Agentforce Agents, and select **Agentforce Agents**.
2. Click **New Agent**.
3. Select **Create from a Template**.
4. Choose the **Agentforce Employee Agent** template and click **Next**.
5. Select the **Job Recommendation** subagent to include its actions. Click **Next**.
6. Fill in the agent details (Name, API Name, Description, Role).
7. Click **Create**.
    
    The agent opens in Agentforce Builder.
8. In Agentforce Builder, review the added **Job Recommendation** subagent and its associated actions.
9. Click **Activate**.

## Assign Agent Access to Applicants

1. Create a new Permission Set (for example, Access Job Rec Agent).
2. In the permission set, go to **Agent Access**.
3. Click **Edit** and add the **Job Recommendation Agent** to the **Enabled Agents** list.
4. Save the permission set.
5. Assign this Permission Set to your Applicant users who should have access to the agent.

## Deploy the Agent

1. Configure the Omni-Channel Flow: Select **Agentforce Employee Agent** in the Route Work action and select the **Job Recommendation Agent** you created.
2. Configure the Messaging Channel: Ensure you enable **Add User Verification**.
3. Navigate to your Applicant Portal site via **Digital Experiences** > **All Sites** > **Builder**.
4. Drag the **Embedded Messaging** component onto your desired page(s).
5. Configure the component: Select the **Embedded Service Deployment** you created.
6. Crucially, enable **Add credential-based user verification**. This allows the agent to identify the logged-in applicant.
7. Publish your Experience Cloud site.

Next Steps:

- Test the agent thoroughly from the Applicant Portal as a logged-in test user. Ensure profile updates are reflected and recommendations are relevant.
- Review the specific actions within the Job Recommendation subagent in Agentforce Builder to understand the agent's capabilities further.