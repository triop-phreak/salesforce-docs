---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3c6200addd3754101b9b26e64f8acb58d4c41203718db335738d08ebd6fdeef
title: Install the Agentforce Commerce Client on PWA Kit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/agentforce-commerce-client/install-on-pwa-kit.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/install-on-pwa-kit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69eb50eadca98ab1cb059817818f14326165edb92aed973e71ba6b112379d804
products:
  - B2C Commerce
---
# Install the Agentforce Commerce Client on PWA Kit

For a PWA Kit storefront, enable and configure the client through a single Managed Runtime environment variable, `COMMERCE_AGENT_SETTINGS`. The retail-react-app template, from which the PWA Kit storefront is built, reads that variable, selects the Commerce Client provider, and injects the widget for you.

Before you begin, complete these prerequisite setup.

1. Set up the B2C Shopper Agent. See the [Shopper Agent Setup Overview](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_setup_intro.htm&type=5).
   1. Make sure you have the [Required Licenses for the B2C Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_licences.htm&language=en_US&type=5): Make sure your org has the required licenses provisioned for the B2C Shopper Agent.
   2. [Enable Agentic Commerce Search for the Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_agentic_comm_search_enable.htm&language=en_US&type=5) so that the Shopper Agent can return relevant product results.
   3. [Create a B2C Shopper Agent Using the Automated Setup](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_run_auto_setup.htm&type=5)
2. Meet these requirements:
   - Business Manager access with permissions to edit cartridge paths.
   - Node.js 18 or later is available on a local system.

## Configure the Managed Runtime (MRT) Environment for the Client

`COMMERCE_AGENT_SETTINGS` is a Managed Runtime (MRT) environment variable, stored per-project and per-environment on Salesforce's Managed Runtime hosting service.

COMMERCE_AGENT_SETTINGS replaces the entire agent configuration object, so include every setting the storefront needs, not just the properties you're changing.

1. Log into Managed Runtime Admin Console at `https://runtime.commercecloud.com/`.
2. Select the Project, and then select the Environment.
3. Go to **Environment Variables**, find the variable `COMMERCE_AGENT_SETTINGS`, and add the JSON.

   **note:** If the variable doesn't exist, add it.

   Example of a minimal working configuration:

   ```json
   {
     "enabled": "true",
     "provider": "commerce-client",
     "salesforceOrgId": "00DXXXXXXXXXXXXXXX",
     "scrt2Url": "https://your-org.my.salesforce-scrt.com",
     "cc_esDeveloperName": "YOUR_EMBEDDED_SERVICE_DEVELOPER_NAME",
     "cc_cdnVersion": "1.46.1"
   }
   ```

   - Set `provider` to `commerce-client` to load this widget.
   - Set `salesforceOrgId`, `scrt2Url`, and `cc_esDeveloperName` connection properties. Use the values from the messaging channel's connection snippet you copied previously.
   - For CDN loading mode only, enter `cc_cdnVersion` to specify the widget release.

4. Save your changes.

   The project redeploys automatically.

5. (Optional) Add other properties to customize the appearance and behavior of the client. To see all available properties, go to [Customize the Agentforce Commerce Client](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/customize-commerce-client.md).

**note:** Streaming of agent responses requires a capabilities version of `65` or later. On PWA Kit this defaults to `65`, so you don't need to set `cc_capabilitiesVersion` explicitly.

## Deploy the PWA Kit Client Bundle

From the template project `packages/template-retail-react-app`, push a bundle to Managed Runtime:

```bash
npm run push -- --projectSlug <project-slug>
```

To push and deploy to a specific target environment, add `--target` and `--wait`:

```bash
npm run push -- --projectSlug <project-slug> --target production --wait
```

## Disable the Commerce Client for a PWA Kit Storefront

The Agentforce Commerce Client widget is controlled by `COMMERCE_AGENT_SETTINGS` environment variable, so you can disable or revert it without a redeploy:

| **Action** | **Change** |
| --- | --- |
| Disable the widget | Set `"enabled": "false"`. |
| Revert to a prior widget release | Set `cc_cdnVersion` to the previous version. |
