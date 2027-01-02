---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3354c8278fa3e6ed24b7a9e2e485c0b0b9e702dd9ba1801904a4e3410b71c3a7
title: Composite Response Body
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/tooling-responses-composite-composite.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/tooling-responses-composite-composite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1eee1f3b27006249f9a47ab4f5506095e07128aed8c506ee94b6615b98370fbd
products:
  - Salesforce Platform
---

# Composite Response Body

Describes the result of a `/composite` request.

## Composite Results

### compositeResponse

- **Type**: [Composite Subrequest Result](#composite-subrequest-result)[]
- **Description**: Collection of subrequest results

### JSON Example



```nolang
{
   "compositeResponse" : [{
      Composite Subrequest Result
      },{
      Composite Subrequest Result
      },{
      Composite Subrequest Result
   }]
}
```

## Composite Subrequest Result

### body

- **Type**: The type depends on the response type of the subrequest.
- **Description**: The response body of this subrequest. If the subrequest returns an error, the body includes the error code and message.

### httpHeaders

- **Type**: Map\<String, String\>
- **Description**: Response headers and their values for this subrequest. The `/composite` resource doesn’t support the Content-Length header, so subrequest responses don’t include this header and neither does the top-level response.

### httpStatusCode

- **Type**: Integer
- **Description**: An HTTP status code for this subrequest. If `allOrNone` is set to `true` in the composite request and a subrequest returns an error, all other subrequests return the 400 HTTP status code.

### referenceID

- **Type**: String
- **Description**: The reference ID specified in the subrequest. Use this property to associate subrequests with their results.

### JSON Example



```nolang
{
   "body" : {
      "id" : "001R00000033I6AIAU",
      "success" : true,
      "errors" : [ ]
   },
   "httpHeaders" : {
      "Location" : "/services/data/v40.0/tooling/sobjects/apexclassmember/001R00000033I6AIAU"
   },
   "httpStatusCode" : 201,
   "referenceId" : "apexclassmember_reference_id"
}
```
