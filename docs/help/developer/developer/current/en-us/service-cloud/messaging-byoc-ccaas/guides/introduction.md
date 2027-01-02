---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06e24bdc64e200def33096066107bcab28f005b077c9b7e33833503a36e83633
title: Get Started with Bring Your Own Channel for CCaaS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-byoc-ccaas/guides/introduction.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/introduction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 830636fab65add78d4c63c42309ed082158ce2d43d3468becbd4366a65ef1710
products:
  - Digital Engagement
---
# Get Started with Bring Your Own Channel for CCaaS

Bring Your Own Channel for CCaaS lets customers connect a third party contact center vendor to Salesforce.

This guide provides steps for partner developers to create a solution that integrates Service Cloud with a CCaaS system and package it for distribution on AppExchange. Salesforce admins install the managed package. They then create and maintain a partner contact center with integrated messaging and voice capabilities, add a Messaging channel to a partner telephony contact center, or create a messaging-only partner contact center.

To learn more about Bring Your Own Channel for CCaaS, visit our [learning map](https://help.salesforce.com/s/articleView?id=service.byoc_byoccaas_intro.htm) in Salesforce Help.

**note:** Bring Your Own Channel for CCaaS has a similar name to another Salesforce product named Bring Your Own Channel for Messaging, which lets customers connect third party messaging services to Salesforce. To set up Bring Your Own Channel for Messaging, visit our [learning map](https://help.salesforce.com/s/articleView?id=service.byoc_byoccaas_intro.htm) in Salesforce Help.

To get started, prepare your environment before you enable Bring Your Own Channel for CCaaS.

1. Verify that you have the Digital Engagement SKU with the Partner Messaging add-on license.
2. Verify that your org has the SCRT2 Integration User (API name: sfdc_scrt2) permission set.
3. If you’re using a scratch org to test the managed package, include the [BYOCCaaS](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_scratch_orgs_def_file_config_values.htm#so_byoccaas) add-on feature to the scratch org definition file.
4. Verify that you can access the GitHub repos:
   - [https://github.com/salesforce-misc/byo-demo-connector](https://github.com/salesforce-misc/byo-demo-connector) to access a sample implementation of the interactive Demo UI, which you’ll set up and use to test the APIs. When you try to access the repos for the first time, you’ll need to set up two-factor authentication access.
5. Determine the contact email address to use for the external client app (ECA). This is the person who will receive notifications about the external client app, such as when a Salesforce administrator views the consumer secret of the ECA. This can be your email address.
6. Configure single sign-on. Set Up Single Sign-On (SSO) between Salesforce and your partner system using Salesforce as your Identity Provider (IdP) provider.
7. [Create a Salesforce DX Project](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_ws_create_new.htm) to manage and develop your app.

You're ready to [Enable Bring Your Own Channel for CCaaS](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/enable-messaging-byoc-ccaas.md).
