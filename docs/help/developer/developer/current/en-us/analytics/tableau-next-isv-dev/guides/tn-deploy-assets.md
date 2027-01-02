---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 569672e9a2d3e2858c1359d07306b6509eb9efb3df48efd5a71c984ee55c62a8
title: Deploy Tableau Next Assets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/tableau-next-isv-dev/guides/tn-deploy-assets.md
canonical_url: https://developer.salesforce.com/docs/analytics/tableau-next-isv-dev/guide/tn-deploy-assets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48f5a5c60d7457778132cb29aa26ffdd6aa1634302961f33430e706fcf7535d5
products:
  - Tableau Next
---
# Deploy Tableau Next Assets

Tableau Next Marketplace is designed to share and deploy Tableau Next assets in an org and across orgs. The Marketplace uses the App Template Framework (ATF) to package and deploy assets. Use the ATF to create templates of single assets, like a Tableau Next dashboard, or multiple assets that depend on each other, like a Tableau Next workspace containing analytics assets and Data 360 data assets. An "app" is a collection of multiple, related assets. 

Creating templates is similar to packaging, but it’s more powerful. It ties assets together with tokenized IDs, and providing a run-time engine for customization of assets in each org. We recommend building templates to deploy your Tableau Next and Data 360 solutions to your production orgs and your customers.

Standard packaging is an option as well, but you go further faster by using templates.

To learn more about working with templates, see the [App Template Framework developer guide](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-feature-overview.html).

For details on packaging, see [Use CLI to Deploy Tableau Next Assets from Sandbox to Production](https://developer.salesforce.com/docs/analytics/tableau-next-isv-dev/guide/tn-deploy-assets-using-cli.md).