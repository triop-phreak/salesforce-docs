---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43a65e516bb817c7a29394eb48c55e0fcd9e4be74bf4c9dd7dba1f845fb0e4a5
title: Get Work Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/uc9-default-work-type.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc9-default-work-type.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 786a37161d347109ef1e24fe07f3b9dc423762af7a6c666dfe647da687a6ec34
products:
  - Scheduler
---

# Get Work Type

Default to the work type that is associated with the service territory and work type group.

A work type group represents a general appointment category or topic, such as a home loan or investment.

1.  Use the `Query()` request on the `WorkTypeGroupMember` object to retrieve the work types associated with the work type group selected on the Select Work Type Group screen.

    **Sample Request**

    This sample REST API call uses the `Query()` request to retrieve the work types.

    ```nolang
    https://YOUR_INSTANCE.salesforce.com/services/data/vXX.X/query/?q=
    SELECT+WorkTypeId,WorkType.Name+FROM+WorkTypeGroupMember+WHERE+WorkTypeGroupId+=+'0VSx000000014DmGAI'
    ```

    Where `YOUR_INSTANCE` is a variable.

    **Sample Response**

    The request returns the work type records.

    ```nolang
    {
      "totalSize": 2,
      "done": true,
      "records": [
        {
          "attributes": {
            "type": "WorkTypeGroupMember",
            "url": "/services/data/v55.0/sobjects/WorkTypeGroupMember/0Wzx000000013tICAQ"
          },
          "WorkTypeId": "08qx000000014fnAAA",
          "WorkType": {
            "attributes": {
              "type": "WorkType",
              "url": "/services/data/v55.0/sobjects/WorkType/08qx000000014fnAAA"
            },
            "Name": "WT 3"
          }
        },
        {
          "attributes": {
            "type": "WorkTypeGroupMember",
            "url": "/services/data/v55.0/sobjects/WorkTypeGroupMember/0Wzx000000013tJCAQ"
          },
          "WorkTypeId": "08qx000000014fwAAA",
          "WorkType": {
            "attributes": {
              "type": "WorkType",
              "url": "/services/data/v55.0/sobjects/WorkType/08qx000000014fwAAA"
            },
            "Name": "WT 4"
          }
        }
      ]
    }
    ```

2.  Use the `Query()` request on the `ServiceTerritoryWorkType` object by specifying the work type records retrieved in the previous step to default the work type based on the selected service territory and work type group.

    **Sample Request**

    This sample REST API call uses the `Query()` request to default the work type.

    ```nolang
    https://YOUR_INSTANCE.salesforce.com/services/data/vXX.X/query/?q=
    SELECT+WorkTypeId,WorkType.Name+FROM+ServiceTerritoryWorkType+WHERE+ServiceTerritoryId+=+'0Hhx000000012oSCAQ'+AND+WorkTypeId+IN+('08qx000000014fnAAA','08qx000000014fwAAA')
    ```

    Where `YOUR_INSTANCE` is a variable.

    **Sample Response**

    The request returns the work type records.

    ```nolang
    {
      "totalSize": 1,
      "done": true,
      "records": [
        {
          "attributes": {
            "type": "ServiceTerritoryWorkType",
            "url": "/services/data/v55.0/sobjects/ServiceTerritoryWorkType/0VEx00000001Ag4GAE"
          },
          "WorkTypeId": "08qx000000014fnAAA",
          "WorkType": {
            "attributes": {
              "type": "WorkType",
              "url": "/services/data/v55.0/sobjects/WorkType/08qx000000014fnAAA"
            },
            "Name": "WT 3"
          }
        }
      ]
    }
    ```


On the next page in your app, you can show the service resources and their availability.

