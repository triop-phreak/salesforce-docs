---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb5e662217ea747c52b80ad4e96c1317c6f4ee5ada5b4d08635bb5f574c8ef5b
title: Assessment Responses Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/connect-responses-assessment-responses-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-assessment-responses-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: adfb07edc3511d00a07c04f08e6ef4b0ffb4cbddd2238e19086db1d3a4e8d1cd
products:
  - Industry Solutions
---

# Assessment Responses Output

Output of assessment responses.

| Property Name  | Type   | Description                                                           | Filter Group and Version | Available Version |
| -------------- | ------ | --------------------------------------------------------------------- | ------------------------ | ----------------- |
| `assessmentId` | String | ID of created Assessment.                                             | Small, 60.0              | 60.0              |
| `message`      | String | Message explaining why the request failed.                            | Small, 60.0              | 60.0              |
| `status`       | String | Specifies whether the request succeeded (`true`) or failed (`false`). | Small, 60.0              | 60.0              |
