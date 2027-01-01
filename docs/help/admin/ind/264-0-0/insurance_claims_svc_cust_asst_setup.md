---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a847160f0874a68ab9e569dc643274ea45d69ddcc2dd603ae91d3930e050e66
title: Set Up Claims Service Customer Assistance Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claims_svc_cust_asst_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bf1bf1e8d23bd0b5debe1b113eb7f1424fdffb384502120de32279c8c783d71
description: Use the Claims Service Customer Assistance template to create an agent that files a claim for a policyholder.
products:
  - Financial Services
release: "264"
---
# Set Up Claims Service Customer Assistance Agent

Use the Claims Service Customer Assistance template to create an agent that files a claim for a policyholder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68358e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68358e75 ">To create an agent from an Agentforce Service Agent template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68358e75 ">
              <p>Manage AI Agents</p>
              <p>AND</p>
              <p>Manage Agentforce Service Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter **Agentforce for Financial Services**, and then select **Agentforce for Financial Services**. Select **Claims Service Assistance**, and then turn on **Claims Service Customer Assistance**.
2. [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).
3. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5&language=en_US).
4. From Setup, in the Quick Find box, enter **Organization-Wide Addresses**, and then select **Organization-Wide Addresses**. Add an email address, and then verify it.
    
    One verified address is enough for the verification-code email and the claim email.
5. From Setup, in the Quick Find box, enter **Sharing Settings**, and then select **Sharing Settings**. On Account, set **Default External Access** to **Public Read Only**. Leave Contact as **Controlled by Parent**.
6. On the same page, set the organization-wide default to **Public Read Only** for Insurance Policy, Insurance Policy Asset, Insurance Policy Participant, Insurance Policy Coverage, and Claim.
7. [Create an Agent from an Agentforce Service Agent Template](https://help.salesforce.com/s/articleView?id=ai.service_agent_setup.htm&type=5&language=en_US) by using the Claims Service Customer Assistance template. Commit the Agent Script, and then activate it.
8. Assign these permission sets to the agent user that you created when you created the agent: Agentforce Service Agent User, Insurance Claim for AI Agent, FSCInsurance, and Agentforce Service Agent Object Access.
9. [Enable Object Permissions in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_objects_and_fields.htm&type=5&language=en_US) for that agent user.
    
     
    | Entity | Permission |
    | --- | --- |
    | Account | Read |
    | Contact | Read |
    | Insurance Policies | Read |
    | Insurance Policy Assets | Read |
    | Insurance Policy Participants | Read |
    | Insurance Policy Coverages | Read |
    | Claim | Read, Create, Edit |
    | Claim Item | Read, Create |
    | Claim Participant | Read, Create |
    | Case | Read, Create, Edit |
10. On the permission set **Agentforce Agent Claims\_Service\_Customer\_Assistance Permissions**, edit Field permissions on Claim, Claim Item, Claim Participant, and Case. [Set Field Permissions in Permission Sets and Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_fls.htm&type=5&language=en_US).
11. On Case, create Is Call Back Requested (checkbox) and Requested Callback Time (text, 255). For more information, see [Create a Custom Field](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US).
12. [Turn On Voice Conversations for Claims Service Customer Assistance](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_setup_voice.htm&release=264.0.0&type=5 "Route a policyholder's claim call to the Claims Service Customer Assistance agent. Set up Omni-Channel, a Service Cloud Voice queue, an Omni-Channel flow, and an Agentforce Voice channel.").

#### See Also

- [_Salesforce Help_: Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=platform.security_sharing_owd_about.htm&type=5&language=en_US)