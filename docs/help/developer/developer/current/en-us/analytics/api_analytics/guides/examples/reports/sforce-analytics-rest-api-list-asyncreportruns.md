---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2df068f71eb188abe355346f84d0823d076b7e0762c5a5280a6606143fd4e329
title: List Asynchronous Runs of a Report
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/examples/reports/sforce-analytics-rest-api-list-asyncreportruns.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/sforce-analytics-rest-api-list-asyncreportruns.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63937ff1bfedf5096dae0a903c8ccb492a9b8fe0b8d6660f8d9a2d1e26febf21
products:
  - CRM Analytics
---

# List Asynchronous Runs of a Report

You can get as many as 2000 instances of a report for which you requested asynchronous runs by sending a GET request to the Instances List resource. The instance list is sorted by the date when the run was requested. Report results are stored for a rolling 24-hour period. During this time, based on your user access level, you can access results for each instance of the report that was run.

## Example

A GET request, `/services/data/v29.0/analytics/reports/00OD0000001ZbP7MAK/instances`, to the Instances List resource returns two instances of the report that was run asynchronously. Each URL handle stores report results for that instance.

```nolang
[
    {
        "id": "0LGD000000000IyOAI",
        "requestDate": "2013-08-12T19:06:47Z",
        "status": "Success",
        "url": "/services/data/v29.0/analytics/reports/00OD0000001ZbP7MAK/instances/0LGD000000000IyOAI",
        "ownerId": "005D0000001KvxRIAS",
        "queryable" : false,   
        "hasDetailRows": false,
        "completionDate": "2013-08-12T19:06:48Z"
    },
    {
        "id": "0LGD000000000IjOAI",
        "requestDate": "2013-08-12T18:39:06Z",
        "status": "Success",
        "url": "/services/data/v29.0/analytics/reports/00OD0000001ZbP7MAK/instances/0LGD000000000IjOAI",
        "ownerId": "005D0000001KvxRIAS",
        "queryable" : false,   
        "hasDetailRows": false,
        "completionDate": "2013-08-12T18:39:07Z"
    }
]
```

**See Also**  


-   [Instances List](https://developer.salesforce.com/docs/analytics/reference/reports/sforce-analytics-rest-api-instances-resource.md)

