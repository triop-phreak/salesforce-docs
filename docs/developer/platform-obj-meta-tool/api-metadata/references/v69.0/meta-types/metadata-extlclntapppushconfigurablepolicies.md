---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c95545611c958174aab730b00d5798b81ced63b6fcb9bf5a0b7dc80a3b4d7b8c
title: ExtlClntAppPushConfigurablePolicies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-extlclntapppushconfigurablepolicies.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-extlclntapppushconfigurablepolicies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58fbc77c0958df81819f5f5f4e89a4e1ae538bf69e41359acb1c9bc54e7fbbdf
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

