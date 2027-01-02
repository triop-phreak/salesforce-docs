---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 922996cf397e3264ef79562b3fca70f7675eeb07109b55e8f051ccbac996801b
title: LWC API Modules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-api-modules.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-api-modules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 674c9c8d911c69ce1a56f1e6cc7bcd7399c543061bca5ed2e8da41ff3d637f22
products:
  - Salesforce Platform
---
# LWC API Modules

These API modules provide access to record data and Salesforce APIs.

## Record Data

| API Module Name                                                      | Provides wire adapters and functions to work with...                                                          | First Available in API Version |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| [lightning/uiAppsApi](https://developer.salesforce.com/docs/platform/lwc/guide/reference-ui-api.md)                           | Data and metadata for apps displayed in the Salesforce UI                                                     | 50.0                           |
| [lightning/graphql](https://developer.salesforce.com/docs/platform/lwc/guide/graphql/reference-lightning-graphql-module.md)   | Retrieves and manages record data using GraphQL API. Supports optional fields and dynamic query construction. | 65.0                           |
| [lightning/uiGraphQLApi](https://developer.salesforce.com/docs/platform/lwc/guide/graphql/reference-lightning-graphql-api.md) | Retrieves and manages record data using GraphQL API. Supports Mobile Offline use cases.                       | 57.0                           |
| [lightning/uiLayoutApi](https://developer.salesforce.com/docs/platform/lwc/guide/reference-ui-api.md)                         | Record layout metadata and data                                                                               | 62.0                           |
| [lightning/uiListApi (Deprecated)](https://developer.salesforce.com/docs/platform/lwc/guide/reference-ui-api.md)              | Superseded by ui-lists-api                                                                                    | 45.0                           |
| [lightning/uiListsApi](https://developer.salesforce.com/docs/platform/lwc/guide/reference-ui-api.md)                          | Metadata for a list view                                                                                      | 52.0                           |
| [lightning/uiObjectInfoApi](https://developer.salesforce.com/docs/platform/lwc/guide/reference-ui-api.md)                     | Object metadata and picklist values                                                                           | 45.0                           |
| [lightning/uiRecordApi](https://developer.salesforce.com/docs/platform/lwc/guide/reference-ui-api.md)                         | Record data                                                                                                   | 46.0                           |
| [lightning/uiRelatedListApi](https://developer.salesforce.com/docs/platform/lwc/guide/reference-ui-api.md)                    | Related list metadata and record data                                                                         | 53.0                           |

## Commerce Cloud APIs

| API Module Name                                                                                                                   | Provides wire adapters and functions to work with...                                                                         | First Available in API Version |
| --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| [lightning/commerceCartApi](https://developer.salesforce.com/docs/platform/lwc/guide/commerce-cart/reference-lightning-commerce-cart-api.md)                                               | Carts for buyers in a webstore, such as creating and deleting carts, and managing cart promotions and inventory reservations | 62.0                           |
| [lightning/commerceRegisterGuestBuyerApi](https://developer.salesforce.com/docs/platform/lwc/guide/commerce-register-guest-buyer/reference-lightning-commerce-register-guest-buyer-api.md) | Guest buyer registration against a webstore                                                                                  | 62.0                           |
| [lightning/commerceRepricingApi](https://developer.salesforce.com/docs/platform/lwc/guide/commerce-repricing/reference-lightning-commerce-repricing-api.md)                                | Pricing and product details for Order Management repricing scenarios                                                         | 62.0                           |

## Experience Cloud APIs

| API Module Name                                                                  | Provides wire adapters and functions to work with...          | First Available in API Version |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------ |
| [experience/blockBuilderApi](https://developer.salesforce.com/docs/platform/lwc/guide/reference-experience-block-builder-api.md)          | Components in Marketing Cloud Next content and CMS extensions | 66.0                           |
| [experience/cmsDeliveryApi](https://developer.salesforce.com/docs/platform/lwc/guide/reference-experience-cms-api.md)                     | Content from an enhanced CMS workspace                        | 54.0                           |
| [experience/cmsEditorApi](https://developer.salesforce.com/docs/platform/lwc/guide/reference-experience-cms-editor-api.md)                | Content editor of an enhanced CMS workspace                   | 54.0                           |
| [lightning/cmsDeliveryApi](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-cms-delivery-api-list-content.md) | Content from Salesforce CMS                                   | 52.0                           |

## Lightning Console API

| API Module Name                                                                                                                                                                                 | Provides wire adapters and functions to work with... | First Available in API Version |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------ |
| [lightning/conversationToolkitApi](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_methods_enhanced_lightning_conversationtoolkitapi_lwc.htm) | Enhanced Messaging channels                          | 60.0                           |
| [lightning/platformUtilityBarApi](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_methods_lightning_utilityBarAPI.htm)                        | Utility bars, as part of Lightning Console API       | 61.0                           |
| [lightning/platformWorkspaceApi](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_methods_lightning_workspaceAPI.htm)                          | Workspace tabs, as part of Lightning Console API     | 59.0                           |

## Other Salesforce APIs

| API Module Name                                                                                                                                                           | Provides wire adapters and functions to work with...                                                                              | First Available in API Version |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| [lightning/analyticsWaveApi](https://developer.salesforce.com/docs/platform/lwc/guide/analytics/reference-lightning-analytics-wave-api.md)                                                                                         | Data and metadata for CRM Analytics assets, execute queries, and schedule data syncs for recipes, dataflows, and data connectors. | 52.0                           |
| [lightning/distributedMarketing](https://developer.salesforce.com/docs/platform/lwc/guide/distributed-marketing/reference-lightning-distributed-marketing-api.md)                                                                  | The Distributed Marketing modal, such as for launching the multi-step send wizard                                                 | 66.0                           |
| [lightning/empApi](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-emp-api)                                                  | Platform events, such as subscribing to a streaming channel                                                                       | 45.0                           |
| [lightning/enterpriseSearchApi](https://developer.salesforce.com/docs/platform/lwc/guide/enterprise-search/reference-enterprise-search.md)                                                                                         | Search results, suggestions, sources, and objects from Agentforce Coworker                                                        | 68.0                           |
| [lightning/industriesEducationPublicApi](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-industries-education.md)                                                                                     | Education Cloud, such as updating Benefit Assignment records                                                                      | 60.0                           |
| [lightning/mobileCapabilities](https://developer.salesforce.com/docs/platform/lwc/guide/mobile-capabilities/reference-lightning-mobilecapabilities.md)                                                                             | Mobile functionalities, such as for barcode scanning and contacts access                                                          | 48.0                           |
| [lightning/serviceCloudVoiceToolkitApi](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_lc_toolkit_overview.htm) | Service Cloud Voice, as part of Service Cloud Voice Toolkit API                                                                   | 52.0                           |
| [lightning/serviceKnowledgeApi](https://developer.salesforce.com/docs/platform/lwc/guide/service-knowledge/reference-lightning-service-knowledge-api.md)                                                                           | Knowledge articles, such as retrieving the view count statistics                                                                  | 60.0                           |
| [lightning/uiLearningPlatformApi](https://developer.salesforce.com/docs/platform/lwc/guide/reference-ui-api.md)                                                                                                                    | Data related to learning items used with Enablement programs                                                                      | 62.0                           |
