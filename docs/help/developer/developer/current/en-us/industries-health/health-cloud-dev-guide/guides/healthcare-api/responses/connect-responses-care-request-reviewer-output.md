---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0a1358df7a8e80c365205d930c78bbb33b4361cf8671225605c60f5aa8d7cbd
title: Care Request Reviewer Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-care-request-reviewer-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-care-request-reviewer-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47c0ee3149c3226b09e02dfa19dec7c75b5d7661aee8bd42313e353461fad9e8
products:
  - Life Sciences
---

# Care Request Reviewer Output

Output representation of the care request reviewer.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contentDocument`|[Content Document Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-content-document-output.md)|The details of the content document.|Big, 57.0|57.0|
|`id`|String|The ID of the care request reviewer.|Big, 52.0|52.0|
|`reviewDate`|String|The date when the care request was reviewed.|Big, 52.0|52.0|
|`reviewer`|String|The name of the user who reviewed the care request.|Big, 52.0|52.0|
|`reviewerNotes`|String|The notes related to the review.|Big, 52.0|52.0|
|`reviewerType`|String|The type of the reviewer who reviewed the care request. <br/>Possible values are:<br/><ul><li>`Medical Director Review`</li><li>`Registered Nurse Review`</li><li>`Physician Review`</li><li>`Peer Review`</li></ul>|Big, 52.0|52.0|
|`status`|String|The status of the care request.<br/>Possible values are:<br/><ul><li>`Approved`</li><li>`Denied`</li><li>`In process`</li></ul>|Big, 52.0|52.0|

