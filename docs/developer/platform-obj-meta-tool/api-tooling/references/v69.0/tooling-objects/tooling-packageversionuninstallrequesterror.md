---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da98177afe630c78d85f33b1e47b6f973c8e21244b15d2c920b48cb612548059
title: PackageVersionUninstallRequestError
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-packageversionuninstallrequesterror.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-packageversionuninstallrequesterror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a78acacd70e5f8130fd2f34e80f71dd1a8033be1cb53de6867aaa864f0eb514a
products:
  - Salesforce Platform
---

# PackageVersionUninstallRequestError

Represents an error encountered while requesting an uninstall of a Package2Version (second-generation package version).

## Version

Introduced in API version 40.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Fields

### Message

- **Type:** string
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Description:** The error that was encountered during the request of an uninstall of the second-generation package version.

### ParentRequestId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the SubscriberPackageVersionUninstallRequest object associated with this error. The ID starts with the string `06y`.
- **Relationship name:** ParentRequest
- **Relationship type:** relationship
- **Refers to:** [SubscriberPackageVersionUninstallRequest](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-subscriberpackageversionuninstallrequest.html)

