---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc332a9ef076e835b5f50df3db605319dd82af01e8d4e186d9a208a2a6cb4955
title: Get Marketing Cloud Next Segment Members
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-manage-segments/mc-manage-segments-get-members/mc-manage-segments-get-members.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-segments-get-members.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53cfa4512d7782c4082dd21ecac63cee26ca3729beb7e36564aeae8e13d12d2a
products:
  - Marketing Cloud Next
---
# Get Marketing Cloud Next Segment Members

Retrieve a list of members in a segment by using the [Data 360 Segment Members](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_cdp_ssot_segment_members.htm) endpoint in Connect API.

## Prerequisite

Before you send a request to Connect API, obtain a bearer token. For more information, see [Connect to REST-based APIs](https://developer.salesforce.com/docs/marketing/mc-connect-apis/mc-connect-apis-rest.md).

## Send the Request

To retrieve a list of segment members, send a GET request to the `/services/data/{apiVersion}/ssot/segments/SEGMENT_API_NAME/members` endpoint. Replace `SEGMENT_API_NAME` with the API of the segment that you want to retrieve a list of members for.

```
GET /services/data/{apiVersion}/ssot/segments/SEGMENT_API_NAME/members HTTP/1.1
Host: YOUR_SUBDOMAIN.my.salesforce.com
Content-Type: application/json
Authorization: Bearer YOUR_BEARER_TOKEN
```

If the request is successful, the response body contains a list of segment members.

```json
{
    "data": [
        {
            "deltaType": "new",
            "id": "1175a1b5c71d8cc748449c309bd57965",
            "snapshotType": "F",
            "timestamp": "2024-01-23T18:25:02.924Z",
            "versionStamp": "2024-01-22T18:29:11.841Z"
        },
        ...
    ],
    "endTime": "2024-01-24T19:57:24.000Z",
    "filter": "Delta_Type__c in ( new , existing )",
    "limit": 100,
    "offSet": 0,
    "orderBy": "Id__c asc",
    "rowCount": 15,
    "startTime": "2024-01-24T19:57:23.000Z",
    "totalCount": 15
}
```

You can filter, sort, and limit the results by adding query parameters. For information and code examples, see [getSegmentMembers](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-connect-segments?meta=getSegmentMembers).
