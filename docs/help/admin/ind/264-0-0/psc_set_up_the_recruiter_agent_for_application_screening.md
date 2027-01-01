---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9531f6e84f39f9a118ab7ad0fc3cb0002d3661eae67a1320def0c8d6aa386727
title: Set Up the Recruiter Agent for Application Screening
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_the_recruiter_agent_for_application_screening.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_the_recruiter_agent_for_application_screening.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 005956889a78e2132ad76c5a98e9c70490fd889da74ff19f60fa25e5944a585c
description: Create an Agentforce Employee Agent and add the Application Screening subagent to it. Create and assign a permission set to give recruiters access to the agent.
products:
  - Public Sector
release: "264"
---
# Set Up the Recruiter Agent for Application Screening

Create an Agentforce Employee Agent and add the Application Screening subagent to it. Create and assign a permission set to give recruiters access to the agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

1. [Create the Recruiter Agent, if one doesn’t exist.](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_the_recruiter_agent.htm&release=264.0.0&type=5 "Create an agent with the Agentforce Employee Agent template. If you want to identify potential candidates for a job opening from the pool of past applicants, add the Candidate Sourcing subagent to it. Add the Skill-Based Candidate Sourcing subagent to the agent to identify potential candidates based on their skillset. Create and assign a permission set to give recruiters access to the agent.")
2. Add the Application Screening subagent.
    1. Click **New**, and select **Add from Asset Library**.
    2. Search for and select the Application Screening subagent, and then click **Finish**.
    3. In Agentforce Builder, use the Conversation Preview area to test your agent with some utterances.
    4. Activate the agent.
3. [Create and assign the Recruiter Agent permission set.](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_the_recruiter_agent.htm&release=264.0.0&type=5)