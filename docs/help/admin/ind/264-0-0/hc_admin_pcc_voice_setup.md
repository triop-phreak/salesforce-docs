---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ebb59cc0fa5d9b27ff0c63de29cfac83f4f2b75f4cb3e5ab9ec4d3ae61ca7bf
title: Set Up Agentforce Voice for Payer Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_voice_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_voice_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30770e17b165a4231b88913748d299ac179b9a137a2fc745229958cf189415a5
description: To route incoming calls and web chat messages from members to the Health Contact Center Assistant, set up Agentforce Voice for Payer Contact Center. The Health Contact Center Assistant verifies the caller, answers questions about claims, prior authorizations, member plan coverage, and provider networks, and creates cases for follow-up. This setup builds the Health Contact Center Assistant agent from a template and connects it to a Salesforce Voice phone number and, optionally, an enhanced web chat channel.
products:
  - Health
release: "264"
---
# Set Up Agentforce Voice for Payer Contact Center

To route incoming calls and web chat messages from members to the Health Contact Center Assistant, set up Agentforce Voice for Payer Contact Center. The Health Contact Center Assistant verifies the caller, answers questions about claims, prior authorizations, member plan coverage, and provider networks, and creates cases for follow-up. This setup builds the Health Contact Center Assistant agent from a template and connects it to a Salesforce Voice phone number and, optionally, an enhanced web chat channel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

1. In Setup, find and select **Contact Center for Health Cloud**.
2. Select **Agentforce for Payer Contact Center**.
3. Complete the steps listed in the **Configure the Health Contact Center Assistant Agent** section.

- **[Licenses and Permission Sets for Agentforce Voice for Payer Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_voice_licenses.htm&release=264.0.0&type=5)**  
    By using Agentforce Voice for Payer Contact Center, your reps work in a voice- and messaging-enabled workspace with the Health Contact Center Assistant agent. The workspace draws on licenses across Health Cloud, Agentforce, Salesforce Voice, and the platform, plus permission sets assigned by user role.
- **[Configure the Contact Center Identity Verification Subagent](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_identity_verification_subagent.htm&release=264.0.0&type=5)**  
    To verify a caller's identity before your contact center agent shares protected health information, review, configure, and add the Contact Center Identity Verification subagent and its actions to your contact center agent.
- **[Set Up the Einstein User for the Health Cloud Contact Center Agent](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_voice_einstein_user.htm&release=264.0.0&type=5)**  
    To run the Health Contact Center Assistant agent in your org, set up a dedicated Einstein-type user. Create the user, license it for Health Contact Center, and assign the Voice, Health Cloud, and Agentforce permission sets that the agent's four subagents use to act on your org's records.
- **[Set Up the Health Contact Center Assistant Subagents](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_voice_subagents.htm&release=264.0.0&type=5)**  
    To help the Health Contact Center Assistant agent access data and act on records in your org, set up Data 360 and then configure the agent's subagents.
- **[Review Health Cloud Contact Center Assistant Flows](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_voice_flows.htm&release=264.0.0&type=5)**  
    To have the Health Contact Center Assistant agent create cases after each interaction, review and activate prebuilt flows. Update the phone number in the Wrap Up Voice Call flow, update the channel name in the Wrap Up Messaging Session flow, and confirm the Link Verified Account to Engagement flow matches your org's setup.
- **[Review the Health Contact Center Assistant Agent Prompt](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_voice_prompt.htm&release=264.0.0&type=5)**  
    To help your Health Contact Center Assistant categorize caller inquiries and route them to the right subagent, review the Health Contact Center Assistant prompts.

#### See Also

- [Create a Voice-Enabled Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_voice.htm&type=5&language=en_US)
- [Set Up Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.afcc_sv_setup.htm&type=5&language=en_US)
- [Quickly Set Up Enhanced Chat v1 or v2 for Testing](https://help.salesforce.com/s/articleView?id=ind.fsc_identity_verification.htm&type=5&language=en_US)
- [Configure Verification Fields](https://help.salesforce.com/s/articleView?id=ind.fsc_identity_verification.htm&type=5&language=en_US)