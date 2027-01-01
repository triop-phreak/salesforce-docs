---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86ae0d08147e46ae9d853720a5dac547ad52a396f1317a7982ea32a528c79763
title: Register an Agent with Enterprise-Managed Authorization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_register_an_agent_ema.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_an_agent_ema.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 225a71c03ddebc95f7587470307b3c9709d41edf928ecc83230525ade84cb89e
description: Let your identity provider vouch for your users so that they connect a third-party agent.
products:
  - Salesforce Platform
release: "264"
---
# Register an Agent with Enterprise-Managed Authorization

Let your identity provider vouch for your users so that they connect a third-party agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Core</strong>, <strong>Advanced</strong>, and <strong>Max</strong> Editions. Also available with an upgrade in <strong>Professional</strong> and <strong>Performance</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d2678e88">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2678e88 ">To register an agent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2678e88 "><code>ManageAgenticIdentity</code></td>

          </tr>
        </tbody>
      </table>

Enterprise-Managed Authorization (EMA) is the MCP-specific form of cross app access. With EMA, your identity provider controls which agents act for which users. The identity provider issues a signed assertion, called an Identity Assertion JWT Authorization Grant (ID-JAG). The agent exchanges the ID-JAG for a Salesforce access token.

- [Prepare your org](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&release=264.0.0&type=5 "Before you register a third-party agent in the Headless Toolkit App, make sure that your org has Flex Credits and Digital Wallet, and that your admins have permission to register and manage agents.") for the Headless Toolkit App.
- [Activate an MCP server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/activate-mcp-servers.html) that the agent uses, and copy the Server URL from the server's detail page. This can be done before or after registering the agent, but the URL is needed to connect the agent and the MCP server.
- Set up an OpenID Connect identity provider, such as Okta, and federate it with your agent provider. In the identity provider, create an OpenID Connect app for Salesforce. Then set up single sign-on (SSO) so that users log in to the agent provider through the identity provider.
- In Salesforce, set an OpenID Connect authentication provider for your identity provider. Its registration handler links each Salesforce user to the user's identity provider account through a Federation ID.
- [Create the permission set](https://help.salesforce.com/s/articleView?id=ind.task_create_a_sf_perm_set.htm&language=en_US) that you assign users who need to work with the agent. EMA requires a permission set, and the list shows only permission sets that already exist.
- To limit what the agent can do, [create a scope](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_create_a_scope.htm&release=264.0.0&type=5 "A scope sets a base level of access for every object and field, and then applies exceptions to specific objects and fields. A scope can only reduce an agent's access, not increase it. An agent can't access objects or fields that its assigned user can't access, even if the scope sets exceptions for them.").

## Register the Agent in the Headless Toolkit App

Register the AI agent to use EMA in the Headless Toolkit App.

1. In the Headless Toolkit App, under Secure, open Agent Identity, and then click **Register an Agent**.
2. For Agent name, enter a name that describes the agent's job. Start the name with a letter, and use up to 32 characters.
3. For Managed by, keep Current User, or select the user who's accountable for configuring, activating, and deactivating the agent.
4. Set where the agent runs, and click Next.
    - On a provider's server for agents that run on a provider's server. These agents get a consumer secret that the provider stores securely.
    - On each user's local machine only for desktop tools that don’t run on a server. These agents don't get a consumer secret.
5. For How the agent authenticates, select With third-party identity provider (Enterprise-Managed Authorization).
6. Select the authentication provider for your identity provider, and click Next.
7. Select the permission set that users need to work with the agent, and click Next.
8. For Which scope applies to this agent?, select a scope, select Create a new scope, or select Assign no scope. Without a scope, the agent has the same permissions that each of its users have.
9. Save the agent.

## Copy the Agent's Credentials

Copy the agent's consumer key and secret.

1. On Agent Identity, open the agent.
2. Click **Consumer Key and Secret**, and reauthenticate when prompted. Viewing these credentials requires admin permissions.
3. Copy the consumer key and consumer secret.
    
    For an agent that runs on each user's local machine, copy only the consumer key.

## Add the Agent as a Custom Connector with EMA

For your agent providers, set up cross-app access in your identity provider. Turn on cross-app access for the Salesforce app by using a Salesforce MCP server base URL and your Salesforce OpenID Connect issuer URL. Then register the agent, and add the agent provider's app as a delegated caller that connects to the Salesforce app with the agent's consumer key. In the agent provider, add a connection to a Salesforce MCP server. For the exact steps, see your identity provider's and agent provider's documentation.

Configure Claude.ai.

1. In Claude.ai, open Admin settings, and then select Connectors.
2. Click Add, and then select the option to add a custom connector.
3. In the Add custom connector dialog, for Name, enter a name that your users recognize, such as Salesforce. Users see this name in their connectors list.
4. For Remote MCP server URL, enter a Salesforce MCP server URL.
5. Expand Advanced settings.
    1. For OAuth Client ID, enter the agent's consumer key.
    2. For OAuth Client Secret, enter the agent's consumer secret.
6. Under Connection methods, turn on Managed authorization.
    
    Claude opens the managed authorization setup.
7. On the Connect step, open the setup guide for your identity provider, and complete the guide in your identity provider.
    
    The guide provides the Salesforce values to enter, including the Salesforce issuer URL. When the guide asks for the audience or the agent's client ID, enter the agent's consumer key. Check the client ID before you save the resource connection, because some identity providers, such as Okta, don't let you change it later.
8. Return to Claude.ai, and click **Run test**.
    
    The test requests an ID-JAG from your identity provider, exchanges it for a Salesforce access token, and connects to the MCP server. If Claude asks you to log in again through SSO, log in and run the test again.
9. Click **Continue**.
10. On the Roles step, select the roles whose members connect through managed authorization, and then click **Continue**.
    
    Members in other roles keep logging in through the browser.
11. On the Scopes step, make sure that the **mcp\_api** scope is selected.
12. Click **Save & turn on**, and then close the connector details. The connector appears in the list with the Individual, Managed authorization type.