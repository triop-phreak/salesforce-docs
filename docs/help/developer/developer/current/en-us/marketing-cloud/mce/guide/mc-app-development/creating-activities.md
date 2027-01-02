---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 591b1e44d10ed6277285ca1e7cd0861df3403639e64facd85a2d0d300215f201
title: Build Custom Activities and Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-app-development/creating-activities.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating-activities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82f704b0d1b231f25a50452c6e33069c2c445417c978a483ae72ac87e0c12f83
products:
  - Marketing Cloud Engagement
---
# Build Custom Activities and Events

For simplicity, the documentation mostly refers to custom activities. In Journey Builder, custom events and custom activities use the same framework, so building either object follows the same structure. For event-specific instructions, see Considerations for Building Custom Activities.

Salesforce Customer Support doesn't provide support for your custom Journey Builder events and activities.

## Prerequisites

- A working knowledge of RequireJS for dependency management.
- A working knowledge of jQuery.
- An understanding of the Postmonger event framework
- Access to a Marketing Cloud Engagement account with a fully configured Journey Builder instance.
- An understanding of how journeys function in Journey Builder.

## Steps

1. Create the custom activity. Custom activities contain three fundamental components.

   - [Custom activity UI](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/custom-activity-ui.md) - Contains the activity's code and assets and is hosted on a public web server.
   - [config.json](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/custom-activity-config.md) - Application extension that defines your custom activity.
   - customActivity.js - Contains Postmonger events and sits in between your configuration app in the iframe and Journey Builder. See the [Example Custom Activity](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/example-rest-activity.md) and [Postmonger Events Reference](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/using-postmonger.md) for details.

2. Host the custom activity. Use a web server that communicates via SSL (port 443). Salesforce recommends using Heroku as a hosting provider.

3. Register the [custom component endpoint](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/define-jb-extension-app-center.md). Register the hosting endpoint for your custom activity in an installed package.

## Related Items

- [Journey Spec](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/getting-started.md)
- [Data Binding](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-apis/how-data-binding-works.md)
- [Troubleshoot Custom Activities](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/troubleshoot-custom-activities.md)
- [Considerations for Building Custom Events](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating-events.md)
