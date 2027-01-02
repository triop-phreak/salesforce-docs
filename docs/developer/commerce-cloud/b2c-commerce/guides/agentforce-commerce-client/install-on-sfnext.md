---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22efa24c0a51cb940340dc35457e1545e8cef55412c7a7b9fd2982ad93286b0e
title: Install the Agentforce Commerce Client on Storefront Next
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/agentforce-commerce-client/install-on-sfnext.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/install-on-sfnext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35c5655a66f5f4151e1b0cd764376f201a835de80f5426929738d7275e2862ec
products:
  - B2C Commerce
---
# Install the Agentforce Commerce Client on Storefront Next

For Storefront Next, enable and configure the Agentforce Commerce Client through a Managed Runtime environment variable, `PUBLIC__app__commerce__shopperAgent`. The [storefront-next](https://github.com/SalesforceCommerceCloud/storefront-next-template) template reads that variable, selects the Commerce Client provider, and injects the client widget.

Before you begin, complete these prerequisite setup.

1. Set up the B2C Shopper Agent. See the [Shopper Agent Setup Overview](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_setup_intro.htm&type=5).
   1. Make sure you have the [Required Licenses for the B2C Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_licences.htm&language=en_US&type=5): Make sure your org has the required licenses provisioned for the B2C Shopper Agent.
   2. [Enable Agentic Commerce Search for the Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_agentic_comm_search_enable.htm&language=en_US&type=5) so that the Shopper Agent can return relevant product results.
   3. [Create a B2C Shopper Agent Using the Automated Setup](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_run_auto_setup.htm&type=5)

## Enable the Client for Storefront Next

To configure the Commerce Client, set the `PUBLIC__app__commerce__shopperAgent` environment variable in your Managed Runtime environment, or in your local `.env` file for local development.

1. Get the required connection values for the client messaging channel. You specify these values in the managed runtime environment variable.
2. Log in to the Managed Runtime Admin Console ([https://runtime.commercecloud.com/](https://runtime.commercecloud.com/)).
3. Select your project, and then select the environment.
4. Under Environment Variables, add or edit the variable `PUBLIC__app__commerce__shopperAgent`. This example is the minimum configuration.

   ```json
   {
     "enabled": "true",
     "provider": "commerce-client",
     "commerceClientScriptSourceUrl": "https://cdn.search.cimulate.ai/copilot-widget/1.36.0/messaging.umd.js",
     "scrt2Url": "https://your-org.salesforce-scrt.com",
     "salesforceOrgId": "00Dxx0000000001",
     "esDeveloperName": "My_Embedded_Service",
     "headerText": "Commerce Assistant",
     "disclaimerMarkdown": "This is AI and can make mistakes.",
     "commerceClientDisplayMode": "panel",
     "commerceClientPanelWidth": "420px",
     "commerceClientMode": "messaging",
     "commerceClientLogoUrl": "https://cimulate.ai/logo.png"
   }
   ```

5. Replace fields in `PUBLIC__app__commerce__shopperAgent` with the connection values you copied previously. See [Record Connection Channel Settings for Client Installation](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/install-the-commerce-client.md#record-connection-channel-settings-for-client-installation). Replace the `esDeveloperName` value with Embedded Service Deployment Developer Name.
   - Replace the `scrt2Url` value with the URL value.
   - Replace the `salesforceOrgId` value with the copied OrganizationId value.
   - `commerceClientScriptSourceUrl` refers to the script of the Cimulate NPM package that powers search. We recommend you use the latest version in the URL. Get the latest version from [https://www.npmjs.com/package/@cimulate/copilot-widget](https://www.npmjs.com/package/@cimulate/copilot-widget).

The client is now configured for Storefront Next.

**note:** The previous environment variable name, `PUBLIC__app__cimulateAgent`, is deprecated. It's kept for backward compatibility, so existing implementations continue to work. Use `PUBLIC__app__commerce__shopperAgent` for new implementations. If both variables are set, `PUBLIC__app__commerce__shopperAgent` takes precedence.

## Disable Agentforce Commerce Client

The widget is controlled entirely by the `PUBLIC__app__commerce__shopperAgent` environment variable. To disable the client, set the `enabled` property to false.

### Related resources

- [Shopper Agent for Storefront Next](https://developer.salesforce.com/docs/sfnext/guides/sfnext-shopping-agent.md)
- [Agentforce Commerce Client Overview](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/agentforce-commerce-client-overview.md)
- [Customize the Agentforce Commerce Client](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/customize-commerce-client.md)
