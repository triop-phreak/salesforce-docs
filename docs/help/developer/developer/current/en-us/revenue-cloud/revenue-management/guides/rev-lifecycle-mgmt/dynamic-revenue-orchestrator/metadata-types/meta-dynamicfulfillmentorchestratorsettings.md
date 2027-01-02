---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a61b3b2301147efb419b2f02b3128ade617dfd7cea44d35a9e17337452853bc
title: DynamicFulfillmentOrchestratorSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/metadata-types/meta-dynamicfulfillmentorchestratorsettings.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/meta-dynamicfulfillmentorchestratorsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28ba8c96ed0f563a0310dda8cd454b84e4b8e5bb022d923f70422d390dbbf68a
products:
  - Revenue Cloud
---

# DynamicFulfillmentOrchestratorSettings

Represents the settings for Dynamic Revenue Orchestrator.

## Parent Type and Manifest Access

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

`DynamicFulfillmentOrchestratorSettings` values are stored in the `DynamicFulfillmentOrchestratorSettings.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

DynamicFulfillmentOrchestratorSettings components are available in API version 61.0 and later.

## Fields

| Field Name                    | Field Type | Description                                                                                                                                                                                                                                                                                                                              |
| ----------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `enableDFOFallout`            | boolean    | Indicates whether to enable fallout management to handle fallouts and retry policies (`true`) or not (`false`). The default value is `false`. See [Turn On Feature to Manage Fallout](https://help.salesforce.com/s/articleView?id=ind.dro_turn_on_features_to_manage_fallout_and_service_level_agreements.htm).                         |
| `enableDFOJeopardy`           | boolean    | Indicates whether to enable management of Service Level Agreements (`true`) or not (`false`). The default value is `false`. See [Turn On Feature to Manage Service Level Agreements](https://help.salesforce.com/s/articleView?id=ind.dro_turn_on_features_to_manage_fallout_and_service_level_agreements.htm).                          |
| `enableDFOPref`               | boolean    | Indicates whether to enable features of Dynamic Revenue Orchestrator (`true`) or not (`false`). The default value is `false`. See [Turn On Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=ind.dro_turn_on_dynamic_revenue_orchestrator.htm).                                                                 |
| `enableDROCommonOrchestrator` | boolean    | Indicates whether to enable Common Orchestrator features (`true`) or not (`false`). The default value is `false`. This field is available only in orgs with the Dynamic Common Orchestrator or Dynamic Common Orchestrator Advanced permission. Available in API version 67.0 and later.                                                 |
| `enableDROFutureDatedTasks`   | boolean    | Indicates whether to enable the Future Dated Steps feature (`true`) or not (`false`). The default value is `false`. See [Enable Future Dated Steps](https://help.salesforce.com/s/articleView?id=ind.enable_future_dated_steps.htm). Available in API version 63.0 and later.                                                            |
| `enableDROInflightRequest`    | boolean    | Indicates whether to allow changes to fulfillment requests that are in progress (`true`) or not (`false`). The default value is `false`. Available in API version 64.0 and later.                                                                                                                                                        |
| `enableDROTaskSource`         | boolean    | Indicates whether to link a Salesforce manual task to a fulfillment step source (`true`) or not (`false`). The default value is `false`. See [Enable the Linking of Task to Step Source](https://help.salesforce.com/s/articleView?id=ind.dro_turn_on_feature_to_link_task_to_step_source.htm). Available in API version 63.0 and later. |

## Declarative Metadata Sample Definition

The following is an example of a DynamicFulfillmentOrchestratorSettings component.



```xml
<DynamicFulfillmentOrchestratorSettings xmlns="http://soap.sforce.com/2006/04/metadata">
     <enableDFOPref>true</enableDFOPref>
     <enableDFOFallout>true</enableDFOFallout>
     <enableDFOJeopardy>true</enableDFOJeopardy>
     <enableDROCommonOrchestrator>true</enableDROCommonOrchestrator>
     <enableDROFutureDatedTasks>true</enableDROFutureDatedTasks>
     <enableDROInflightRequest>true</enableDROInflightRequest>
     <enableDROTaskSource>true</enableDROTaskSource>
</DynamicFulfillmentOrchestratorSettings>
```

The following is an example `package.xml` that references the previous definition.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>DynamicFulfillmentOrchestrator</members>
        <name>Settings</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).
