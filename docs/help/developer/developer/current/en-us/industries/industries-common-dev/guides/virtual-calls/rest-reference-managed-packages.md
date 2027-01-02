---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5a10a1c68f460587ea93805d37bff706ee7138e41198ddb25f8f43c03776442
title: Access Industries Features Deployed Using Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/virtual-calls/rest-reference-managed-packages.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/rest-reference-managed-packages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20a96cd9d8b419daf0873d02978f3a7831a064638e801f9907f7c9bd81274a73
products:
  - Industry Solutions
---

# Access Industries Features Deployed Using Managed Packages

Some of the features of Industries are deployed in your org using managed packages. To access records of features that are deployed using managed packages, you must use Apex REST methods.

| Required Editions                                                                                            |
| ------------------------------------------------------------------------------------------------------------ |
| Health Cloud and Financial Services Cloud are available in Salesforce Classic and Lightning Experience       |
| Available in: Enterprise, Performance, and Unlimited Editions with Health Cloud and Financial Services Cloud |

When trying to access records of features deployed using a managed package, the REST call URL must contain the namespace of the managed package.

`https://instance.salesforce.com/services/apexrest/packageNamespace/MyMethod/.`

For example, here's how a call to view the details of all the individuals in an org where Health Cloud's managed package is deployed.

`services/apexrest/org1_gs0/v1/individual/`

To know more about Apex REST methods, see [Apex REST Methods](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_rest_methods.htm).
