---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20acc8d12692e25930011990c182955b6f48e8b4666284a6ba1fdc8ca1561f40
title: Care Request Reviewer Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-care-request-reviewer-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-care-request-reviewer-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 787eb9a4acc6cb5fdd6f7c3e5da2c7a5758cf6781365ab43b8501e8fbdc28121
products:
  - Life Sciences
---

# Care Request Reviewer Input

The general details of the care request, care request item, care request drug, or care diagnosis associated with the care request reviewer.

## Root XML tag

`<careRequestReviewer>`

## JSON example


```nolang

"careRequestReviewers": [{
   "reviewer": "0cmx0000000JP7WAAW",
   "reviewerType": "Registered Nurse Review",
   "status": "In process",
   "reviewDate": "2021-04-20T13:09:04.359Z",
   "reviewerNotes": "Care Request Review is In Process"
}]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contentDocument`|[Content Document Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-content-document-input.md)|The details of the content document.|No|57.0|
|`id`|String|The ID of the care request reviewer.|Yes|52.0|
|`reviewDate`|String|The date when the care request was reviewed.|No|52.0|
|`reviewer`|String|The name of the user who reviewed the care request.|Yes|52.0|
|`reviewerNotes`|String|The notes related to the review.|No|52.0|
|`reviewerType`|String|The type of the reviewer who reviewed the care request. <br/>Possible values are:<br/><ul><li>`Medical Director Review`</li><li>`Registered Nurse Review`</li><li>`Physician Review`</li><li>`Peer Review`</li></ul>|No|52.0|
|`status`|String|The status of the care request.<br/>Possible values are:<br/><ul><li>`Approved`</li><li>`Denied`</li><li>`In process`</li></ul>|No|52.0|

