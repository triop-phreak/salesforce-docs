---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24e59786558b9899fc384f7e847de52aaa02d9562de9e00fb69256da033367d6
title: Get Work Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/uc6-get-work-types.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc6-get-work-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e05557a9ba422dfdb5f2182ff8e9b1aebb8c3ae6dd14073d0b1619d9f4114965
products:
  - Scheduler
---

# Get Work Types

Get the correct work type record that represents the work type group and service territory that are selected in the previous step.

A work type represents a type of work to be performed in Salesforce Scheduler. A work type is a template representing an appointment topic (work type group) with an appointment location (service territory). It defines key appointment parameters such as appointment duration, preparation and wrap-up buffers, and availability timings.

1.  Use the `Query()` request on the WorkTypeGroupMember object to retrieve a work type for the work type group selected in the Get Work Type Groups step.

    **Sample Request**

    This sample REST API call uses the `Query()` request retrieve work type records that are associated with the selected work type group.

    ```nolang
    https://yourInstance.salesforce.com/services/data/vXX.X/query/?q=SELECT+Id,Name,
    WorkTypeGroupId,WorkTypeId+FROM+WorkTypeGroupMember+WHERE+WorkTypeGroupId+=+'0VSB0000000TbhWOAS'
    ```

    **Sample Response**

    The request returns the work type records.

    ```nolang
    {
      "totalSize" : 2,
      "done" : true,
      "records" : [ {
        "attributes" : {
          "type" : "WorkTypeGroupMember",
          "url" : "/services/data/v53.0/sobjects/WorkTypeGroupMember/0WzB0000000TbZcKAK"
        },
        "Id" : "0WzB0000000TbZcKAK",
        "Name" : "00000047",
        "WorkTypeGroupId" : "0VSB0000000TbhWOAS",
        "WorkTypeId" : "08qB00000002ocgIAA"
      }, {
        "attributes" : {
          "type" : "WorkTypeGroupMember",
          "url" : "/services/data/v53.0/sobjects/WorkTypeGroupMember/0WzB0000000Tbm5KAC"
        },
        "Id" : "0WzB0000000Tbm5KAC",
        "Name" : "00000048",
        "WorkTypeGroupId" : "0VSB0000000TbhWOAS",
        "WorkTypeId" : "08qB0000000UF63IAG"
      } ]
    }
    ```

2.  Use the `Query()` request on the ServiceTerritoryWorkType object to filter the correct work type for the selected service territory selected in the Get Service Territories step.

    **Sample Request**

    This sample REST API call uses the `Query()` request to find the correct work type for the selected service territory.

    ```nolang
    https://yourInstance.salesforce.com/services/data/vXX.X/query/?q=SELECT+Id,Name,
    ServiceTerritoryId,WorkTypeId+FROM+ServiceTerritoryWorkType+WHERE+WorkTypeId+=+'08qB00000002ocgIAA'+AND+
    ServiceTerritoryId+=+'0HhB00000001P0PKAU'
    ```

    **Sample Response**

    The request returns the work type records.

    ```nolang
    {
      "totalSize" : 1,
      "done" : true,
      "records" : [ {
        "attributes" : {
          "type" : "ServiceTerritoryWorkType",
          "url" : "/services/data/v53.0/sobjects/ServiceTerritoryWorkType/0VEB0000000TbbrOAC"
        },
        "Id" : "0VEB0000000TbbrOAC",
        "Name" : "00000063",
        "ServiceTerritoryId" : "0HhB00000001P0PKAU",
        "WorkTypeId" : "08qB00000002ocgIAA"
      } ]
    }
    ```


On the next page in your app, you can show the service resources and their availability.

