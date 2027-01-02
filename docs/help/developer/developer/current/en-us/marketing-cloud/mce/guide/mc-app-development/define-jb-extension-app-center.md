---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 035c2e65a3903a645cf9924692dd0a60e0e1dd43d55e4f14017bda4b26f41fb3
title: Register an Endpoint for Custom Journey Builder Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-app-development/define-jb-extension-app-center.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/define-jb-extension-app-center.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9edd78da2b864fe5ad3ffbf2b661e1d4389e8ef820c97658ccf90b2d14dd3cf7
products:
  - Marketing Cloud Engagement
---
# Register an Endpoint for Custom Journey Builder Component

After you know the hosted endpoint for your custom activity or event UI, you must register that endpoint in an installed package. To add events or activities to an existing app, add them as components in the same package.

**note:** Configuration changes to endpoints in your installed package don't apply to existing custom activities already configured in your account. To apply changes to your installed package, reconfigure the custom activity in a new journey version.

1. [Create an installed package](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/install-packages.md) or navigate to an existing package.
2. Under Components, click **Add Component**.
3. Select **Journey Builder Activity** or **Journey Builder Entry Source**.
4. Type a **Name** and **Description** for the activity or entry source. This name isn't displayed on the Journey Builder canvas. We recommend that you give the activity or entry source the same name here as in the config.json file.
5. For activities, select a category to determine which section the activity appears under on the Journey Builder Canvas. If a category is specified in the config.json file for the activity, that category overrides the value that you select here.
6. For **Endpoint URL**, enter the base URL for your application. Journey Builder loads all assets relative to this endpoint.
7. Save the component.

## Related Items

- [Build Custom Activities and Events](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating-activities.md)
- [List Your App in AppExchange](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/list-app-appexchange.md)
