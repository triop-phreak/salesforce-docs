---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc61af4eae7eb3a30f27dbfd4dd10207fee4f2706a1f5003efa61c25928d8a91
title: Get Work Type Groups
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/uc1-get-work-type-group.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc1-get-work-type-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a609d2b47a49382bacf496a285aa3f5c1fb643579881a5cb7b524d8d30bf28d1
products:
  - Scheduler
---

# Get Work Type Groups

A work type group represents a general appointment category or topic, such as a home loan or investment. Show your users your work type groups on the landing page by retrieving the list of work type groups from your Salesforce instance. Your users can select a work type group from the list while booking appointments.

1.  Create a page to show your work type groups.

2.  Use the `Query()` request on the WorkTypeGroup object to retrieve the list of work type groups from your Salesforce instance.

    **Sample Request**

    ```nolang
    https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/query/?q=SELECT+Id,+Name+From+WorkTypeGroup​+Where+isActive+=+true+ORDER+BY+NAME
    ```

    Where `YOUR_INSTANCE` is a variable.

    **Sample Response**

    The request returns the work type group records.

    ```nolang
    
    {
      "totalSize": 3,
      "done": true,
      "records": [
        {
          "attributes": {
            "type": "WorkTypeGroup",
            "url": "/services/data/v57.0/sobjects/WorkTypeGroup/0VSS700000000sLOAQ"
          },
          "Id": "0VSS700000000sLOAQ",
          "Name": "Wealth Management"
        },
        {
          "attributes": {
            "type": "WorkTypeGroup",
            "url": "/services/data/v57.0/sobjects/WorkTypeGroup/0VSS700000000sQOAQ"
          },
          "Id": "0VSS700000000sQOAQ",
          "Name": "Loans"
        },
        {
          "attributes": {
            "type": "WorkTypeGroup",
            "url": "/services/data/v57.0/sobjects/WorkTypeGroup/0VSS700000000sVOAQ"
          },
          "Id": "0VSS700000000sVOAQ",
          "Name": "Banking"
        }
      ]
    }
    ```

3.  Parse the JSON response, and display the work type groups on a page that you created.


Your users can select a work type group for the appointment from the page.

