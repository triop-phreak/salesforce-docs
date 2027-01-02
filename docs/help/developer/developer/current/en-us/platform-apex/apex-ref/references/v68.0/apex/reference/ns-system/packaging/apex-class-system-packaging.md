---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: edaa3189adf40918d32a934329a8469e98fc22acc695e8e22aa333e09fae4f66
title: Packaging Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/packaging/apex-class-system-packaging.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-packaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 095d128a7ddee9689bbaf3a7dc023d60357030fe4fab565df7601741f84ed025
products:
  - Salesforce Platform
---

# Packaging Class

Contains a method for obtaining information about managed and unlocked packages.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

In the context of a package, use the getCurrentPackageId method to retrieve the packageID.

-   **[Packaging Methods](#packaging-methods)**  


## Packaging Methods

The following are methods for `Packaging`.

-   **[getCurrentPackageId()](#getcurrentpackageid)**  


    Returns the context `packageID` in managed and unlocked packages.


### getCurrentPackageId()

Returns the context `packageID` in managed and unlocked packages.

#### Signature

`public String getCurrentPackageId()`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

For managed packages, this method can be combined with [isCurrentUserLicensedForPackage(packageId)](#getcurrentpackageid) to retrieve the `packageId` at runtime. Then, use `packageId` to confirm that the contextual user is licensed to use that managed package.

