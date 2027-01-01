---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0448f48900b0cbce48793491df721615d4837270a7ab51b891e9dcb52745e733
title: Initialize the Personalization Module
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/web-integration/configure-web-personalization/initialize-einstein-personalization-module.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/initialize-einstein-personalization-module.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d69d662c32f3a222a6aa1fd432b525c42e1a69f15ab9479604b6663ae9193bc1
products:
  - Salesforce Personalization
---
# Initialize the Personalization Module

To use the Personalization module, you must initialize it at the beginning of your sitemap. Initialize the module using the `SalesforceInteractions.Personalization.Config.initialize` method, as shown in this example.

```javascript
SalesforceInteractions.Personalization.Config.initialize({
  personalizationExperienceConfigs: [YOUR_PERSONALIZATION_EXPERIENCES],
  customFlickerDefenseConfig: [CUSTOM_FLICKER_DEFENDER_CONFIGURATION],
  customEngagementConfig: [CUSTOM_ENGAGEMENT_DESTINATIONS_CONFIGURATIONS],
});
```

**important:** Since the module initialization must occur before the sitemap is initialized, you must call the `SalesforceInteractions.Personalization.Config.initialize` method before you call `SalesforceInteractions.init`.

The `SalesforceInteractions.Personalization.Config.initialize` method accepts the objects described in this table.

| Object                             | Type  | Description                                                                                                                        |
| ---------------------------------- | ----- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `personalizationExperienceConfigs` | Array | Optional. Specify personalization experiences to be included in the configuration.                                                 |
| `customFlickerDefenseConfig`       | Array | Optional. Configure flicker defense mechanisms used to prevent content flicker when retrieving and rendering personalized content. |
| `customEngagementConfig`           | Array | Optional. Define custom destinations to send engagement data.                                                                      |
