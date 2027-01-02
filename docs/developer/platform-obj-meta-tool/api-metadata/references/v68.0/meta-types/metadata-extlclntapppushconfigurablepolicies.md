---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5115c583410b68900f79e9bcd7fd17b83d3a8a287fb5e02f7406817f1ed155ce
title: ExtlClntAppPushConfigurablePolicies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-extlclntapppushconfigurablepolicies.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-extlclntapppushconfigurablepolicies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1242212090bc0f9805ceacbf34cffe432e428f48ba1c6ab338e1e983a6d14f2e
products:
  - Salesforce Platform
---
# ExtlClntAppPushConfigurablePolicies

Represents an external client app’s push notification policies configuration.

**note:** The ExtlClntAppPushConfigurablePolicies metadata type is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

The ExtlClntAppPushConfigurablePolicies metadata type requires the OAuth plugin for External Client Apps. See [OAuth Plugin Enablement with Metadata API](https://help.salesforce.com/s/articleView?id=xcloud.meta_enable_oauth_plugin.htm&type=5) in Salesforce Help.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExtlClntAppPushConfigurablePolicies components have the suffix `.ecaPushPlcy` and are stored in the `extlClntAppPushPolicies` folder.

## Version

Introduced in API version 64.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### externalClientApplication

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the associated external client app.

### isFullContent

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates if push notifications display the full notification title and body text (`true`). When set to `false`, standard notifications display a generic message and custom notifications display only the notification title.

### label

- **Type:** string
- **Required:** No
- **Description:** Label for the external client app’s push notification policies configuration.

