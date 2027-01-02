---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00c0c8e84600947240a13db6d3eaf924d7c6ae894eafd317083277d9c5c32f0c
title: Package Version Header
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/headers/headers-packageversion.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/headers-packageversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24400aaa3680fa6b40bc014681964d7b7551c26e7bb0493dfaabeabe0c1a0d6b
products:
  - Salesforce Platform
---

# Package Version Header

Specifies the version of each package referenced by a client. A package version is a number that identifies the set of components and behavior contained in a package. This header can also be used to specify a package version when making calls to an Apex REST web service.

The Package Version header can be used with the following resources: Describe Global, sObject Describe, sObject Basic Information, sObject Rows, sObject Layouts, Query, QueryAll, Search, and sObject Rows by External ID.

## Header Field Name and Values

-   **Field name and value**: `x-sfdc-packageversion-[namespace]: xx.x`, where `[namespace]` is the unique namespace of the managed package and `xx.x` is the package version.
-   **Example**: `x-sfdc-packageversion-clientPackage: 1.0`

