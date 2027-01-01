---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b5872ca950e06ef2fbf2b21f7df74a15ec3603eb3ce8e1c83df1bf9383c5e48
title: Set Up Merchant Agent for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_merchant_agent_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_merchant_agent_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f102c0573a51b733ea81f18af84ad101ee279c56f1b9d933cf51e896c1dda0bd
description: To use the Merchant Agent with B2C Commerce and the connected Salesforce org, complete the required setup tasks. The instructions assume that you’re a B2C Commerce admin and Salesforce admin responsible for merchandising in your organization.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Up Merchant Agent for B2C Commerce

To use the Merchant Agent with B2C Commerce and the connected Salesforce org, complete the required setup tasks. The instructions assume that you’re a B2C Commerce admin and Salesforce admin responsible for merchandising in your organization.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Before you begin, make sure that you have:

- Admin access to Business Manager.
- Admin access to a Salesforce org.
- Admin access to Account Manager, if you use Account Manager as the identity provider (IdP).
- Permission to manage Auth Providers in your Salesforce org.

## What Tasks Do I Complete to Set Up the Merchant Agent?

Use this checklist to make sure that you complete all required setup tasks for enabling the Merchant Agent. The Where column shows whether you do each task in Business Manager, Account Manager, or your Salesforce org, so you can involve the right admin. If a task doesn’t work as expected, see the troubleshooting topic at the end of the list.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185230e68">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185230e71">Where</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e68 "><a href="https://help.salesforce.com/s/articleView?id=cc.b2c_merchant_agent_license_requirements.htm&amp;release=264.0.0&amp;type=5" title="Review the licenses required to use the Merchant Agent with B2C Commerce. With the required licenses, use of the Merchant Agent is unmetered.">Merchant Agent License Requirements for B2C Commerce</a></td>

            <td data-label="Where" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e71 ">Contact your Account Executive </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e68 "><a href="https://help.salesforce.com/s/articleView?id=cc.b2c_connected_comm_salesforce_connection.htm&amp;language=en_US" target="_blank">Connect Your B2C Commerce Instance to
                Salesforce</a>. This step sets up a trusted data exchange between B2C Commerce
              and a dedicated Salesforce org so that the Merchant Agent can work.</td>

            <td data-label="Where" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e71 ">Business Manager (Administration app)</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e68 ">Configure single sign-on (SSO). See <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_merchant_agent_setup.htm&amp;release=264.0.0&amp;type=5">Which Single Sign-On Option Do I Use?</a> in this
              topic.</td>

            <td data-label="Where" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e71 ">
              <p>Account Manager IdP: Configure at Account Manager and Salesforce org.</p>
              <p style="margin-bottom:0;">Salesforce IdP: Configure at Salesforce org.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e68 "><a href="https://help.salesforce.com/s/articleView?id=cc.b2c_configure_salesforce_sign_on_url.htm&amp;release=264.0.0&amp;type=5" title="After you create an Auth Provider in the Salesforce IdP sandbox org, Salesforce generates a single sign-on URL. Add this URL to the identity synchronization setting in Business Manager. These instructions apply whether Account Manager or the Salesforce org is the IdP for B2C Commerce Merchant Agent access.">Configure the Salesforce Sign-On URL in Business Manager</a></td>

            <td data-label="Where" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e71 ">Salesforce org and Business Manager</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e68 "><a href="https://help.salesforce.com/s/articleView?id=cc.b2c_enable_einstein_agentforce_for_merchant_agent.htm&amp;release=264.0.0&amp;type=5" title="To use B2C Commerce Merchant Agent features, enable Einstein and Agentforce in your Salesforce org.">Enable Einstein AI, Agentforce, and the Merchant Agent</a></td>

            <td data-label="Where" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e71 ">Salesforce org</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e68 "><a href="https://help.salesforce.com/s/articleView?id=cc.b2c_assign_merchant_agent_roles.htm&amp;release=264.0.0&amp;type=5" title="In B2C Commerce Business Manager, configure user roles and permissions that can access the B2C Merchant Agent features. The feature requires a single permission, BM_Agentforce_Org, which is assignable to any role.">Assign Merchant Agent Roles and Permissions</a></td>

            <td data-label="Where" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e71 ">Business Manager</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e68 "><a href="https://help.salesforce.com/s/articleView?id=cc.b2c_test_merchant_agent.htm&amp;release=264.0.0&amp;type=5" title="After completing the B2C Commerce Merchant Agent setup process, test the setup. Use the agent to create a boost rule with a natural-language prompt.">Test the Merchant Agent</a></td>

            <td data-label="Where" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e71 ">Business Manager</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e68 "><a href="https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshoot_merchant_agent_setup.htm&amp;release=264.0.0&amp;type=5" title="If you can't access the B2C Commerce Merchant Agent or create a rule with the agent, review these issues and their solutions.">Troubleshoot Merchant Agent Setup</a></td>

            <td data-label="Where" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e71 ">Salesforce org and Business Manager</td>

          </tr>
        </tbody>
      </table>

## Which Single Sign-On Option Do I Use?

For the Merchant Agent to work, configure single sign-on (SSO) between B2C Commerce and Salesforce. Use Account Manager or Salesforce as the Identity Provider (IdP) to establish the trust relationship between the two applications.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185230e221">Identity provider</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185230e224">Configuration Tasks</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Identity provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e221 ">Account Manager</td>

            <td data-label="Configuration Tasks" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e224 ">
              <ul>
                <li>Add an API Client in Account Manager.</li>

                <li>Add Account Manager as an Auth Provider in your Salesforce org.</li>

              </ul>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_idp.htm&amp;release=264.0.0&amp;type=5" title="If you’re using Account Manager as an IdP, complete these tasks for the B2C Commerce Merchant Agent to work.">Configure SSO Using Account Manager as the IdP</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Identity provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e221 ">Salesforce</td>

            <td data-label="Configuration Tasks" class="slds-cell-wrap" style="vertical-align:top;" headers="d185230e224 ">
              <p>If Salesforce is the IdP, the setup depends on whether the B2C Commerce
                instance connects to a Salesforce production org or to a sandbox org.</p>
              <ul>
                <li>If your connection is to a production org, configure a login flow at the
                  primary Salesforce org. No Auth Provider is necessary. See <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_sso_idp_production_org.htm&amp;release=264.0.0&amp;type=5" title="If your B2C Commerce instance connects to a Salesforce production org, configure a login flow so the Merchant Agent can work. No Auth Provider setup is required.">Configure
                    SSO to a Salesforce IdP Production Org</a>.</li>

                <li>If your connection is to a sandbox org, create an External Client App in the
                  production org, and then configure the Auth Provider in the sandbox org. See
                  <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_sso_idp_sandbox_org.htm&amp;release=264.0.0&amp;type=5" title="If your B2C Commerce instance connects to a Salesforce sandbox org, first configure an External Client App in the production Salesforce org. Then, configure an Auth Provider in the sandbox org. The Auth Provider uses the External Client App that you set up in the production org.">Configure
                    SSO to a Salesforce IdP Sandbox Org</a>.
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Metering for Agentforce and Generative AI Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&language=en_US)
- [Connect Your B2C Commerce Instance to Salesforce](https://help.salesforce.com/s/articleView?id=cc.b2c_connected_comm_salesforce_connection.htm&language=en_US)