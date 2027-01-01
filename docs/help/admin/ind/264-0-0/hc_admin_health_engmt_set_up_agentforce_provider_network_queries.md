---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a69fa10186813dad59f266fd4f337d14ad5e4df174a7ca54304140afd83cd13
title: Set Up Agentforce for Provider Network Search and Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_health_engmt_set_up_agentforce_provider_network_queries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_set_up_agentforce_provider_network_queries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 579aeab557e013ba9b33fb20617263f6e57025121dbccf43b02af87e5b218ba8
description: Configure Agentforce so that members can search for in-network providers from self-service portals. Agentforce for Provider Network Search and Queries helps members check if providers are covered under their health plan, if these providers take new appointments, and more.
products:
  - Health
release: "264"
---
# Set Up Agentforce for Provider Network Search and Queries

Configure Agentforce so that members can search for in-network providers from self-service portals. Agentforce for Provider Network Search and Queries helps members check if providers are covered under their health plan, if these providers take new appointments, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Agentforce for Health Cloud, and Data Cloud add-on licenses</td></tr></tbody></table>

1. Enable Einstein from Einstein Setup and then, Einstein for Health Cloud.
    1. From Setup, in the Quick Find box, enter Einstein Setup and then select **Einstein Setup**.
    2. Enable the **Turn on Einstein** setting.
    3. From Setup, in the Quick Find box, enter Health Cloud and then select **Health Cloud**.
    4. Enable the **Einstein for Health Cloud** setting.
2. [Create an agent](https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_create_agent_for_member_self_service.htm&language=en_US) based on the Agentforce Service Agent template and add the Provider Network Search and Queries subagent to the agent you created.
3. [Give users access to the prompt template](https://help.salesforce.com/s/articleView?id=xcloud.assign_permission_set_to_user.htm&type=5&language=en_US) by assigning the Prompt Template User and Member Self Service Agent Access permission sets.
4. [Set up escalation routing](https://help.salesforce.com/s/articleView?id=ai.agent_call_routing_escalation.htm&language=en_US) to transfer escalations to a human rep.
5. Deploy the [FHIR System Integration in Real Time Using Generic FHIR Client](https://developer.salesforce.com/docs/industries/health/guide/integrations.html#fhir-system-integration-in-real-time-using-generic-fhir-client) integration app to integrate your system using FHIR APIs and retrieve patient data.
6. Select the named credential generated after the MuleSoft Direct Integration setup. This credential is used by the agent to call the deployed prebuilt integration, ensuring secure data exchange.
    1. From Setup, in the Quick Find box, enter Health Engagement Settings and then select **Health Engagement Settings**.
    2. In the Patient and Member Self-Service setup tab, expand **Agentforce for Provider Network and Queries.**
    3. Click **Select Named Credentials** next to the Select Named Credentials for Provider Network and Queries step.
    4. Select the appropriate named credential.
    5. Save your changes.