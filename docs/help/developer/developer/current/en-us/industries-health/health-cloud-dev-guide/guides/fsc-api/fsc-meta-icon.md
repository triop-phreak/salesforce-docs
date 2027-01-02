---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bec02426c2aa50598b7de33d946a1a4ade6a22988ee4a9b7035307733143131
title: Icon
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/fsc-api/fsc-meta-icon.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/fsc-meta-icon.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8089d730bb0f0cd68aec9aa6820982e947151a4ea0f6092a57bda12369fcfad
products:
  - Health
---

# Icon

Represents the mapping of custom icons to objects.

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.262.0.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

Icon components have the suffix `.icon` and are stored in the `icons` folder.

## Version

Icon components are available in API version 49.0 and later.

## Special Access Rules

To use this metadata type, your Salesforce org must have the Health Cloud or Financial Services Cloud license.

## Fields

### image

-   **Field Type**: string
-   **Description**: Required. The image file that is mapped to the object. Use the [ContentAsset](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_contentasset.htm) metadata type to hold the icon image referenced in the `image` field.

### key

-   **Field Type**: string
-   **Description**: Required. A field value in the object. For example, with the `PersonLifeEvent`object, possible values for `key` can be `birthday`, `marriage`, `childbirth`, and so on.

### usageType

-   **Field Type**: IconUsageType (enumeration of type string)
-   **Description**: Required. The object that is mapped to the image.
-   **Possible values**:

    -   `PersonLifeEvent`
    -   `InsurancePolicy`
    -   `BusinessMilestone`
    -   `AssetMilestone`
    -   `FinancialAccountMilestone`

## Declarative Metadata Sample Definition

The following is an example of an Icon component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Icon xmlns="http://soap.sforce.com/2006/04/metadata">
    <usageType>PersonLifeEvent</usageType>
    <key>Birth</key>
    <image>image</image>
</Icon>
```

The following is an example `package.xml` that references the previous definition.


```xml

<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>icons</members>
        <name>Icon</name>
    </types>
    <version>49.0</version>
</Package>
```

