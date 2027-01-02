---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22b74bcff9be8b50c0c0f0fc051a75506cfa98a9880306661e939ca309a944d8
title: Global Unique ID Setup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/deployment-guide/deployment-global-uid-setup.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-global-uid-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a532c462aa78227f644d4c1d7c7c95e82c3237926f4bc38bc5b072f486fd173
products:
  - Revenue Cloud
---

# Global Unique ID Setup

The establishment of a Global Unique ID (GUID) column on all objects during day-one initialization is a recommended practice for Salesforce DevOps.

Salesforce uses its own internal ID for records, but this ID isn't portable. The same record in a testing, sandbox, or production org has different Salesforce IDs. This makes tracking a single piece of data across environments nearly impossible. By introducing your own custom, externally set GUID, you have a single, immutable, and universally consistent identifier.

**note:** You can also choose your preferred method to maintain the mapping of records IDs across orgs.

Before performing any deployment work, establish your GUID across all database objects, and across all Salesforce orgs involved in your deployment plan.

**note:** Add a GUID field to all objects used during your deployment. Since you can't add fields to metadata types (such as a Flow), use the API name for each metadata type as the unique identifier.

-   **[Create a GUID Field](https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-create-guid-field.md)**  


    Add a GUID field to all objects used during your deployment to ensure unique identification of records across environments.

-   **[GUID Design and Usage](https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-guid-design-concept.md)**  


    The format and values of the Global Unique ID (GUID) are up to you. Here's some guidance on what makes a good versus poor GUID for deployment tracking.


