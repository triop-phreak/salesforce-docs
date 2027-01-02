---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58b9ddeb913afe22739a929e4f148b003fefda3cc3af30d25c667b1666f5d072
title: PackageVersionUninstallRequestError
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-packageversionuninstallrequesterror.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-packageversionuninstallrequesterror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 100cb437336c198ae31eacafe1bead6c5d379fa66b419c953e90c42899533859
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

