---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c9b0405923cbab54687803f9210009332d46820f0e19a0d77e0393859633d11
title: Set Up Agentforce for Formulary Data Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_health_engmt_set_up_agentforce_formulary_data_queries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_set_up_agentforce_formulary_data_queries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 984ac90f077dc945f04ee8e875e1850cf6b2d1fa28d27aa1abd2f998ce9ec365
description: Create a agent that reduces inbound coverage calls by giving patients and members self-service answers about prescription drugs. Members get formulary status, coverage limits, and more affordable options in a portal session instead of waiting on hold, and reps spend more time on complex cases.
products:
  - Health
release: "264"
---
# Set Up Agentforce for Formulary Data Queries

Create a agent that reduces inbound coverage calls by giving patients and members self-service answers about prescription drugs. Members get formulary status, coverage limits, and more affordable options in a portal session instead of waiting on hold, and reps spend more time on complex cases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Agentforce for Health Cloud, and Data Cloud add-on licenses</td></tr></tbody></table>

1. Enable Einstein from Einstein Setup and then, Einstein for Health Cloud.
    1. From Setup, in the Quick Find box, enter Einstein Setup and then select **Einstein Setup**.
    2. Enable the **Turn on Einstein** setting.
    3. From Setup, in the Quick Find box, enter Health Cloud and then select **Health Cloud**.
    4. Enable the **Einstein for Health Cloud** setting.
2. [Give users access to the prompt template](https://help.salesforce.com/s/articleView?id=xcloud.assign_permission_set_to_user.htm&language=en_US&type=5) by assigning the Prompt Template User and Member Self Service Agent Access permission sets.
3. [Create an agent](https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_create_agent_for_member_self_service.htm&language=en_US&type=5) from the Agentforce Service Agent or Patient and Member Services template, and add the Drug Coverage Inquiry subagent to the agent you created.
4. Add a SessionKey variable to the context of the agent you created to track the patient or member's active messaging session. See [Create Variables](https://help.salesforce.com/s/articleView?id=ai.agent_builder_variables_create.htm&language=en_US).
    1. Open the agent in Agentforce Builder.
    2. If a RoutableId context variable is present, rename it to SessionKey.
    3. If SessionKey isn't present, create a linked string context variable named SessionKey. Set the source to @MessagingSession.Id.
5. [Set the welcome message for the agent](https://help.salesforce.com/s/articleView?id=service.configure_the_agentforce_welcome_message.htm&language=en_US&type=5) you created to display when a patient or member starts a new messaging session.
6. Deploy the [FHIR System Integration in Real Time Using Generic FHIR Client](https://developer.salesforce.com/docs/industries/health/guide/integrations.html#fhir-system-integration-in-real-time-using-generic-fhir-client) integration app to integrate your system using FHIR APIs and retrieve patient data.
7. Select the named credential generated after the MuleSoft Direct Integration setup. This credential is used by the agent to call the deployed prebuilt FHIR Formulary integration, ensuring secure data exchange.
    1. From Setup, in the Quick Find box, enter Health Engagement Settings and then select **Health Engagement Settings**.
    2. In the Patient and Member Self-Service setup tab, expand **Agentforce for Formulary Data Queries**.
    3. Click **Select Named Credentials** next to the **Select Named Credentials for Formulary Data Queries** step.
    4. Select the appropriate named credential.
    5. Save your changes.
8. [Deploy your agent on self-service portals](https://help.salesforce.com/s/articleView?id=experience.support_deploy_agent_to_site.htm&type=5#:~:text=Add%20an%20Agentforce%20Service%20Agent%20to%20Your%20Experience%20Cloud%20Site&language=en_US) so that patients and members can complete tasks on their own.
9. [Set up escalation routing](https://help.salesforce.com/s/articleView?id=ai.agent_call_routing_escalation.htm&language=en_US&type=5) to transfer escalations to a human rep.
10. [Add a trusted URL](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&language=en_US&type=5) and add an authorization server and callback endpoints.