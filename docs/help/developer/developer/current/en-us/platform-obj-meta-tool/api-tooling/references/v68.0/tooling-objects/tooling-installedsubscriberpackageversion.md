---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7ebf7fea44c2f32e45d07f4fbdbe688346d0a10de4ea827066e0bafac92a9cd
title: InstalledSubscriberPackageVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-installedsubscriberpackageversion.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-installedsubscriberpackageversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f95d4753855124f84400cc6786438770591697eb5423fe43b334c208baeac92
products:
  - Salesforce Platform
---
# InstalledSubscriberPackageVersion

Deprecated and slated for removal. Represents a package version (first- or second-generation) that is installed in a subscriber’s org.

**warning:** This object is not currently in use. It will be removed in a future release.

## Version

Introduced in API version 40.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Fields

### MinPackageVersionId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Package version ID (foreign key) of the first version of the package that was installed in the org.
- **Relationship name:** MinPackageVersion
- **Relationship type:** relationship
- **Refers to:** [SubscriberPackageVersion](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-subscriberpackageversion.html)

### SubscriberPackageId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** ID of the subscriber package.
- **Relationship name:** SubscriberPackage
- **Relationship type:** relationship
- **Refers to:** [SubscriberPackage](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-subscriberpackage.html)

### SubscriberPackageVersionId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** ID of the subscriber package version.
- **Relationship name:** SubscriberPackageVersion
- **Relationship type:** relationship
- **Refers to:** [SubscriberPackageVersion](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-subscriberpackageversion.html)

