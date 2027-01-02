---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9825b82775a14b2007a401abf2244a35f083b85bbb5ce6d2bdc4453b3bbb0073
title: Response Value Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-response-value-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-response-value-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7384743b53c911b35b0d61c4b74532cf65727ee22e536f05fc447afd5f995ee7
products:
  - Health
---

# Response Value Output

Contains the specific answer data and its sequence for a question within an assessment.

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`response​Identifier`|String|The unique identifier of the retrieved response, such as an answer ID or question name.|
|`response​Question​Sequence`|Integer|The sequence number of the question within the assessment question set.|
|`response​Value`|String|The actual value of the retrieved response provided by the user.|

