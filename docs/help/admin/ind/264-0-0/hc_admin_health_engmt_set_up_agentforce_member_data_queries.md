---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78dea2c49e18020f684c14cbc61cbe0c481f2eb587e4c7562adbac4a56d33ebb
title: Set Up Agentforce for Member Data Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_health_engmt_set_up_agentforce_member_data_queries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_set_up_agentforce_member_data_queries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e42ed63cfd90419492e35cd3f3439b393df7945bf74a3adc84a354da9026350f
description: Configure Agentforce so that members can access their personal data from self-service portals. Agentforce for Member Data Queries helps members check their health plans and coverage, access their health and care history, and more.
products:
  - Health
release: "264"
---
# Set Up Agentforce for Member Data Queries

Configure Agentforce so that members can access their personal data from self-service portals. Agentforce for Member Data Queries helps members check their health plans and coverage, access their health and care history, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Agentforce for Health Cloud, and Data Cloud add-on licenses</td></tr></tbody></table>

1. Enable Einstein from Einstein Setup and then, Einstein for Health Cloud.
    1. From Setup, in the Quick Find box, enter Einstein Setup and then select **Einstein Setup**.
    2. Enable the **Turn on Einstein** setting.
    3. From Setup, in the Quick Find box, enter Health Cloud and then select **Health Cloud**.
    4. Enable the **Einstein for Health Cloud** setting.
2. [Create an agent](https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_create_agent_for_member_self_service.htm&language=en_US) based on the Agentforce Service Agent template and add the Member Data Queries subagent to the agent you created.
3. [Give users access to the prompt template](https://help.salesforce.com/s/articleView?id=xcloud.assign_permission_set_to_user.htm&type=5&language=en_US) by assigning the Prompt Template User and Member Self Service Agent Access permission sets.
4. [Set the welcome message for the agent](https://help.salesforce.com/s/articleView?id=service.configure_the_agentforce_welcome_message.htm&type=5&language=en_US) you created to display when a patient or member starts a new messaging session.
5. [Set up escalation routing](https://help.salesforce.com/s/articleView?id=ai.agent_call_routing_escalation.htm&language=en_US) to transfer escalations to a human rep.
6. Deploy the [FHIR System Integration in Real Time Using Generic FHIR Client](https://developer.salesforce.com/docs/industries/health/guide/integrations.html#fhir-system-integration-in-real-time-using-generic-fhir-client) integration app to integrate your system using FHIR APIs and retrieve patient data.
7. Select the named credential generated after the MuleSoft Direct Integration setup. This credential is used by the agent to call the deployed prebuilt integration, ensuring secure data exchange.
    1. From Setup, in the Quick Find box, enter Health Engagement Settings and then select **Health Engagement Settings**.
    2. In the Patient and Member Self-Service setup tab, expand **Agentforce for Member Data Queries.**
    3. Click **Select Named Credentials** next to the Select Named Credentials for Member Data Queries step.
    4. Select the appropriate named credential.
    5. Save your changes.
8. [Add a trusted URL](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&type=5&language=en_US) and add an authorization server and callback endpoints.
9. [Add a SessionKey variable to the context of the agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_context_variables.htm&type=5&language=en_US) you created to track the patient or member's active messaging session.
10. Finally, deploy your agent on self-service portals so that members can complete tasks on their own.