---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 928f4aadfeda4d2c13a82e46a7a1810808a3f84e9d24e3fabe064488775f8310
title: Test, Deploy, and Distribute Your App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/multi-framework/multi-framework/guides/mfw-lifecycle.md
canonical_url: https://developer.salesforce.com/docs/platform/multiframework/guide/mfw-lifecycle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b14b30d967fed6ac8dfce3b68c7e6809b312063c438171edce5463866dbc0a6
products:
  - Salesforce Platform
---
# Test, Deploy, and Distribute Your App

After you build a Multi-Framework app, you take it from a local project to a published app that users can access. You test your app, deploy the UIBundle to your org, grant users access, and optionally embed or package it for distribution. Because your app is Salesforce metadata, each of these steps uses the same Salesforce DX workflows that you use for other source.

## Move Your App to Production

Work through these tasks in order:

1. **Test your app.** Run the unit and end-to-end tests that ship with your template before you deploy. See [Test Your App](https://developer.salesforce.com/docs/platform/multiframework/guide/mfw-testing.md).
2. **Deploy and publish a UIBundle.** Deploy your app to your org as metadata and publish a version so that users can access it. See [Deploy and Publish a UIBundle](https://developer.salesforce.com/docs/platform/multiframework/guide/mfw-deploy.md).
3. **Manage your app and grant access.** Manage the deployed app in Setup and grant users access. See [Manage Your App and Grant User Access](https://developer.salesforce.com/docs/platform/multiframework/guide/mfw-manage.md).

## Distribute Your App

Share your app beyond a single org:

- [Embed Your App in Salesforce with UI Embedding](https://developer.salesforce.com/docs/platform/multiframework/guide/mfw-ui-embedding.md)
- [Package and Distribute Your App](https://developer.salesforce.com/docs/platform/multiframework/guide/mfw-packaging.md)
