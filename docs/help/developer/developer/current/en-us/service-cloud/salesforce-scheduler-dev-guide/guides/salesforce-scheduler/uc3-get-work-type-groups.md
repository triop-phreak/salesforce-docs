---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db1dd445d623fbb8d6ca1206005db9631a86ce64deb43936f31c0def0ad39d8b
title: Get Work Type Groups
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/uc3-get-work-type-groups.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc3-get-work-type-groups.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5c4af570b2394b76d60ec68c1229241d65d320a253cda8035209c7cfadc30d0
products:
  - Scheduler
---

# Get Work Type Groups

A work type group represents a general appointment category or topic, such as a home loan or investment. Use the `Query()` method on the WorkTypeGroup object to retrieve a list of work type groups.

1.  Create a page in your app where you can show the work type groups from your org.

2.  Use the `Query()` method to retrieve work type groups. For more information, see [Execute a SOQL Query](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_query.htm).

    **Sample Request**

    ```nolang
    https://yourInstance.salesforce.com/services/data/vXX.X/query/?q=SELECT+Id,+Name+From+WorkTypeGroup
    +Where+isActive+=+true+ORDER+BY+NAME+DESC
    ```

    You can use the `toLabel` method to translate the SOQL query results in the language of the user. For more information, see [Translate SOQL Query Results](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/salesforce-scheduler-soql-select-tolabel.md).

    **Sample Response**

    The method returns the available work type groups from your org.

    ```nolang
    {
      "totalSize" : 3,
      "done" : true,
      "records" : [ {
        "attributes" : {
          "type" : "WorkTypeGroup",
          "url" : "/services/data/v59.0/sobjects/WorkTypeGroup/0VSS700000000sLOAQ"
        },
        "Id" : "0VSS700000000sLOAQ",
        "Name" : "Wealth Management"
      }, {
        "attributes" : {
          "type" : "WorkTypeGroup",
          "url" : "/services/data/v59.0/sobjects/WorkTypeGroup/0VSS700000000sQOAQ"
        },
        "Id" : "0VSS700000000sQOAQ",
        "Name" : "Loans"
      }, {
        "attributes" : {
          "type" : "WorkTypeGroup",
          "url" : "/services/data/v59.0/sobjects/WorkTypeGroup/0VSS700000000sVOAQ"
        },
        "Id" : "0VSS700000000sVOAQ",
        "Name" : "Banking"
      } ]
    }
    ```

3.  Parse the JSON response, and display the work type groups on a page in your app so that users can select a work type group during appointment scheduling. Here’s how that page can look.

    ![A representation of the Select Work Type Group screen.](https://developer.salesforce.com/media/salesforce-scheduler-dev-guide/screen_work_type_groups.png)


On the next page in your app, you can provide users an option to search for service territories.

