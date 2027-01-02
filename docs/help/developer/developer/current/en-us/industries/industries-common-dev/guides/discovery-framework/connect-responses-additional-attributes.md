---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e33718987151d76a3b993cbf3e452dcc92f247b32a60afe6c50cfba8fafeeec
title: Additional Attributes Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/connect-responses-additional-attributes.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-additional-attributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1201301399234ad2322dd4591191a02e19f1ad533046681524bfc6cde64e70c3
products:
  - Industry Solutions
---

# Additional Attributes Output

Output representation of the Additional Attributes.

| Attribute Name        | Type   | Description                                                                                                                                                                 | Filter Group and Version | Available Version |
| --------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `approvalDateTime`    | String | Date and time when the assessment was approved by the publisher.                                                                                                            | Small, 63.0              | 63.0              |
| `displayType`         | String | Specifies the display format for questions in the assessment for the end-user. Possible values are:<ul><li>`Sequential`</li><li>`Prior-edit`</li><li>`Random`.</li></ul>    | Small, 63.0              | 63.0              |
| `effectiveFromDate`   | String | The date when the assessment takes effect.                                                                                                                                  | Small, 63.0              | 63.0              |
| `effectiveToDate`     | String | The date until the assessment is in effect.                                                                                                                                 | Small, 63.0              | 63.0              |
| `lastRevisedDateTime` | String | The date and time when the assessment was last revised.                                                                                                                     | Small, 63.0              | 63.0              |
| `performerType`       | String | Specifies the type of performer that can record responses to the assessment. Possible values are:<ul><li>`Patient`</li><li>`Practioner`</li><li>`Related Person`.</li></ul> | Small, 63.0              | 63.0              |
| `purpose`             | String | The purpose of the assessment.                                                                                                                                              | Small, 63.0              | 63.0              |
| `publisher`           | String | The organization or individual that published the assessment.                                                                                                               | Small, 63.0              | 63.0              |
