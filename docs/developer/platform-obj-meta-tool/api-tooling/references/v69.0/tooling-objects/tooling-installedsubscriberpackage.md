---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8dfe6fd01f61fea52083977b470e9d8a38cdc83b51bd615a1ca4f7949c72918
title: InstalledSubscriberPackage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-installedsubscriberpackage.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-installedsubscriberpackage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23295dded57b861f1b35207add3d0e5f4337acfa16201fa856c972d793e9fa29
products:
  - Salesforce Platform
---

# InstalledSubscriberPackage

Represents a package (first- or second-generation) that is installed in a subscriber’s org.

## Version

Introduced in API version 36.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `Query`

## Fields

### MinPackageVersionId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 41.0
- **Description:** Package version ID (foreign key) of the first version of the package that was installed in the org. Starts with `04t`.

### SubscriberPackageId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the subscriber package. Starts with `033`.

### SubscriberPackageVersionId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID that shows the currently installed package version. Starts with `04t`.

## Usage

Query InstalledSubscriberPackage for details about the packages that are installed in your org. Sample SOQL query:

```
SELECT Id, SubscriberPackageId, SubscriberPackage.NamespacePrefix,
      SubscriberPackage.Name, SubscriberPackageVersion.Id,
      SubscriberPackageVersion.Name, SubscriberPackageVersion.MajorVersion,
      SubscriberPackageVersion.MinorVersion,
      SubscriberPackageVersion.PatchVersion,
      SubscriberPackageVersion.BuildNumber
   FROM InstalledSubscriberPackage
   ORDER BY SubscriberPackageId
```

