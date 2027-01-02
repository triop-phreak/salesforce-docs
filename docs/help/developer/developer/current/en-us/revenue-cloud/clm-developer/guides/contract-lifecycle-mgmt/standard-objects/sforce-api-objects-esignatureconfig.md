---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f624a55e6fd9af7669e8203b54e831d45c1782c71d80f6599e8aeaa5a26d37a0
title: ESignatureConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/standard-objects/sforce-api-objects-esignatureconfig.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-esignatureconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39faf8ad0f3d82236e08369206fcfad2a20ff29eb6ef28fb0517d6287bf6b401
products:
  - Salesforce Contracts
---

# ESignatureConfig

The settings for integrating with external eSignature providers. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ConfigType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Indicates the configured setting.

Possible values are:

-   `AnchorString`
-   `SignerRoles`
-   `SyncFileSizeLimit`
-   `CalloutTimeout`
-   `EnvelopesLastPollDate`
-   `CalloutNamedCredential`
-   `eSignVendorAccountId`
-   `RecipientsCustomClass`
-   `DocumentsCustomClass`

The default value is 'AnchorString'.

### ConfigValue

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Value of the configured setting.

### Description

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The description for the configuration setting.

### GroupType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The group to which the configuration setting belongs.

Possible values are:

-   `AnchorTabSetting`
-   `EnvelopeObjectLimits`
-   `CalloutConfigurationSetup`
-   `Envelope`
-   `eSignVendorAccount`
-   `CustomClassSetting`

### Vendor

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The provider type to which the configuration setting belongs. Currently only DocuSign is supported.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ESignatureConfigChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm):** Change events are available for the object.

**[ESignatureConfigFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm):** Feed tracking is available for the object.

**[ESignatureConfigHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.

**[ESignatureConfigOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm):** Sharing rules are available for the object.

**[ESignatureConfigShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm):** Sharing is available for the object.

