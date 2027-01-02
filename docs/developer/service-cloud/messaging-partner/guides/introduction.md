---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3989f0015191a710ba6f3da872f0cca0bdd093bc713cc9022b52eef5073c523c
title: Get Started with Bring Your Own Channel for Messaging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-partner/guides/introduction.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-partner/guide/introduction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f09dd7376adb9c221a9da4d98d94adbbbc2c527d12fa8a2466fb87e1848998f6
products:
  - Digital Engagement
---
# Get Started with Bring Your Own Channel for Messaging

Bring Your Own Channel for Messaging integrates external messaging services with Salesforce. Before Salesforce users can [set up](https://help.salesforce.com/s/articleView?id=service.partner_messaging_setup_steps.htm) and use Bring Your Own Channel for Messaging in their orgs, Salesforce messaging partners must first enable the feature. This guide provides steps to enable Bring Your Own Channel for Messaging.

To learn more about Bring Your Own Channel, visit our [learning map](https://help.salesforce.com/s/articleView?id=service.byoc_byoccaas_intro.htm) in Salesforce Help.

**important:** - Most content in this guide is for Messaging providers who are creating a solution that integrates Service Cloud with their Messaging system and packaging it for distribution on AppExchange. To create your own integration, follow the steps in [Create Your Own Messaging Provider Integration](https://developer.salesforce.com/docs/service/messaging-partner/guide/create-your-own-integration.md). To set up Bring Your Own Channel for Messaging as an admin, see the [Salesforce Help](https://help.salesforce.com/s/articleView?id=service.partner_messaging_intro.htm).

- Bring Your Own Channel for Messaging has a similar name to another Salesforce product named Bring Your Own Channel for CCaaS, which lets customers connect a third party contact center vendor to Salesforce. To set up Bring Your Own Channel for CCaaS, visit our [learning map](https://help.salesforce.com/s/articleView?id=service.byoc_byoccaas_intro.htm) in Salesforce Help.

To get started, prepare your environment before you enable Bring Your Own Channel for Messaging.

1. Verify that you have the Digital Engagement SKU with the Partner Messaging add-on license.
2. Verify that your org has the SCRT2 Integration User (`sfdc_scrt2`) permission set.
3. If you’re using a scratch org to test the managed package, include the [BYOOTT](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_scratch_orgs_def_file_config_values.htm#so_byoott) add-on feature to the scratch org definition file.
4. Verify that you can access the GitHub repos:
   - <https://github.com/salesforce-misc/interaction-service-apis> to reference the schemas for the interaction service inbound APIs and outbound events schema.
   - <https://github.com/salesforce-misc/byo-demo-connector> to access a sample implementation of the interactive Inbound/Outbound Message Demo UI, which you’ll set up and use to test the inbound API.
5. Identify a contact email address for the external client app (ECA). This address receives notifications about the app, such as when a Salesforce administrator views the consumer secret of the ECA.
6. [Create a Salesforce DX Project](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_ws_create_new.htm) to manage and develop your app.

You're ready to [Enable Bring Your Own Channel for Messaging](https://developer.salesforce.com/docs/service/messaging-partner/guide/messaging-partner-setup.md).
