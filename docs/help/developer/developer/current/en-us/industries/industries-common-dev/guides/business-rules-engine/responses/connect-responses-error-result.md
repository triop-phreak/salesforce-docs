---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2908571fcb5119d9008c18630a1f650bb6cd6591fda4960f295296f36e2311e
title: Error Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-error-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-error-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87a8805f86680b3dde0a2e88be3384609e79afedffd2f032a3e2548cf1c6579e
products:
  - Industry Solutions
---

# Error Result

Output representation of the errors in the execution of an expression set.

| Property Name  | Type   | Description                                                                    | Filter Group and Version | Available Version |
| -------------- | ------ | ------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `errorMessage` | String | The message that provides details of the error in executing an expression set. | Small, 55.0              | 55.0              |
| `stepId`       | String | The ID of a step in an expression set version that resulted in an error.       | Small, 55.0              | 55.0              |
