---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75e7813a233672b8a36172554177227d64ccbd58a8f1310e0960aa6fb954297a
title: Deploy Claims Service Customer Assistance to an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claims_svc_cust_asst_deploy_experience_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_deploy_experience_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a6d71c800a0d49740cc50733556e07334bd30d39de0a0fb0b69889e462c296d
description: Make your Claims Service Customer Assistance agent available to customers on your Experience Cloud site. Configure chat and routing settings to handle incoming inquiries, and use a deployment to embed the messaging experience.
products:
  - Financial Services
release: "264"
---
# Deploy Claims Service Customer Assistance to an Experience Cloud Site

Make your Claims Service Customer Assistance agent available to customers on your Experience Cloud site. Configure chat and routing settings to handle incoming inquiries, and use a deployment to embed the messaging experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d203388e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d203388e75 ">To create and edit a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d203388e75 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d203388e75 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d203388e75 ">
              <p>Be a member of the site</p>
              <p>AND</p>
              <p>Create and Set Up Experiences</p>
              <p>OR</p>
              <p>Be a member of the site</p>
              <p>AND</p>
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Be an experience admin, publisher, or builder in that site</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, complete these tasks.

- [Enable Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_enable.htm&type=5&language=en_US)
- [Set Up Claims Service Customer Assistance Agent](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_setup.htm&release=264.0.0&type=5 "Use the Claims Service Customer Assistance template to create an agent that files a claim for a policyholder.")
- [Give users access to Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_prepare_users.htm&type=5&language=en_US)

1. [Create routing configurations for your queues](https://help.salesforce.com/s/articleView?id=service.service_presence_create_routing_configuration.htm&type=5&language=en_US).
2. [Create a fallback queue](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&type=5&language=en_US) to receive any messaging sessions that the associated flow can't route. Add Messaging Session as the supported object and the routing configuration that you created.
3. [Create an Omni-Channel flow](https://help.salesforce.com/s/articleView?id=service.omnichannel_route_to_ai_agent_target.htm&type=5&language=en_US) that routes conversations to your agent. Create a Text variable named `recordId`, and select **Available for Input**. On the Route Work element, set **Fallback Queue** to the fallback queue, and select the Claims Service Customer Assistance agent.
4. [Create an Enhanced Chat channel and deployment](https://help.salesforce.com/s/articleView?id=service.miaw_quick_start.htm&type=5&language=en_US), and then activate the channel.
    
    Salesforce creates an embedded service deployment automatically.
5. From Setup, in the Quick Find box, enter **CORS**, and then select **CORS**. Add the `scrt2` URL from the deployment code snippet.
6. Add the `scrt2` URL as a [trusted URL](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&type=5&language=en_US).
7. From Setup, go to **User Interface**, and then select **Sites**. Open the experience site, and under **Trusted Domains for Inline Frames**, add the Experience Cloud site domain.
8. [Configure an Enhanced Web Chat deployment in an Experience Builder site](https://help.salesforce.com/s/articleView?id=service.miaw_deployment_experience_builder.htm&type=5&language=en_US) on the Customer Portal and on the site created from the Financial Services template. On the Customer Portal, leave **Add credential-based user verification** deselected.
9. [Select a security level in Experience Builder sites](https://help.salesforce.com/s/articleView?id=experience.networks_security_csp_scriptlevel.htm&type=5&language=en_US). Set it to **Relaxed CSP: Permit Access to Inline Scripts and Allowed Hosts**, and add the `scrt2` URL and the community site domain to **Trusted Sites for Scripts**.