---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c66af2ef72b24b6bb6ff7d919b41868e592f328470180812ae7e76f909cd2d68
title: EntitlementTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-entitlementtemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-entitlementtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e7869d2050ac42b691e04b92c662f090ad537fce027ae8e6b1788aa1582b8a7
products:
  - Salesforce Platform
---

# EntitlementTemplate

Represents an entitlement template. Entitlement templates are predefined terms of customer support that you can quickly add to products. For example, you can create entitlement templates for Web or phone support so that users can easily add entitlements to products offered to customers.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

EntitlementTemplate components are stored in the `entitlementTemplates` directory of the corresponding package directory. The file name matches the unique name of the entitlement template, and the extension is `.entitlementTemplate`.

## Version

Lightning Platform EntitlementTemplate components are available in API version 18.0 and higher.

## Fields

### businessHours

- **Type:** string
- **Required:** No
- **Description:** The entitlement's supported business hours.

### casesPerEntitlement

- **Type:** int
- **Required:** No
- **Description:** The total number of cases the entitlement supports.

### entitlementProcess

- **Type:** string
- **Required:** No
- **Description:** The entitlement process associated with the entitlement. Entitlement processes are timelines that include all the steps (milestones) that your support team must complete to resolve cases. Each process includes logic to determine how to enforce the correct service level for your customers.

### isPerIncident

- **Type:** boolean
- **Required:** No
- **Description:** `true` if entitlements created from this template service a limited number of cases; `false` otherwise.

### term

- **Type:** int
- **Required:** No
- **Description:** The number of days the entitlement is in effect.

### type

- **Type:** string
- **Required:** No
- **Description:** The type of entitlement, such as Web or phone support.

## Declarative Metadata Sample Definition

A sample XML definition of an entitlement template is shown below.

```
<?xml version="1.0" encoding="UTF-8"?>
<EntitlementTemplate xmlns="http://soap.sforce.com/2006/04/metadata">
    <businessHours>AlternateBusinessHours</businessHours>
    <casesPerEntitlement>12</casesPerEntitlement>
    <entitlementProcess>Process1</entitlementProcess>
    <isPerIncident>true</isPerIncident>
    <term>33</term>
    <type>Phone Support</type>
</EntitlementTemplate>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

