---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08b95174da172f3a93f4effb55cac8b4d310d3f3bddcc4b15855dbc0e893b9f3
title: Data Processing Engine Additional Information
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/deployment-guide/deployment-data-processing-engine-additional-info.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-data-processing-engine-additional-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcaaf8fb956f4389c1bd7d9946e515752e557f07a5bf6fa54cef6a79bbd50331
products:
  - Revenue Cloud
---

# Data Processing Engine Additional Information

Get to know additional deployment information for Data Processing Engine in Revenue Cloud.

## Deployment Considerations

-   Data Processing Engine objects have `Draft` and `Active` states.
-   The objects must be created in `Draft` state and activated later. The activation is done through API.
-   Configuration can’t be changed after an object is updated to `Active` state.
-   Set the state of the object to `Inactive` for any modifications, and then set the state to `Active`.

## Other Information

-   Data Processing Engine has dependencies on these components.

    -   CRM Analytics or Data Cloud
    -   Bulk API
-   You can deploy Data Processing Engine definitions from one organization to another. Both organizations must be on the same Salesforce release version.

