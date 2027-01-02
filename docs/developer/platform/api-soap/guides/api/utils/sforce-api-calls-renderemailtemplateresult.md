---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d96ceb6b6fd594b7155a23a88c251606bd87fa54d26a898684385031d714961
title: RenderEmailTemplateResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/utils/sforce-api-calls-renderemailtemplateresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-renderemailtemplateresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: daabfbc027a7bcac7a9fa080399e6ab0f78afe7c0ec776f55020db0ad275adc3
products:
  - Salesforce Platform
---

# RenderEmailTemplateResult

Contains status and error information for a request processed by the `renderEmailTemplate()` call, including individual results of rendered email templates.

| Name          | Type                                                              | Description                                                                                                                                                |
| ------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bodyResults` | [RenderEmailTemplateBodyResult](#renderemailtemplatebodyresult)[] | Contains status and error information for each template body that `renderEmailTemplate()` processed in a request, including merged body text of templates. |
| `errors`      | Error[]                                                           | Contains one or more errors that occurred when [renderEmailTemplate()](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-renderemailtemplate.md#renderemailtemplate) rendered a request.    |
| `success`     | boolean                                                           | Indicates whether a request was successfully processed (`true`) or not (`false`).                                                                          |

## RenderEmailTemplateBodyResult

Contains status and error information for each template body that `renderEmailTemplate()` processed in a request, including merged body text of templates.

| Name         | Type                                                    | Description                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------ | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `errors`     | [RenderEmailTemplateError](#renderemailtemplateerror)[] | Contains one or more errors that are associated with a template body that [renderEmailTemplate()](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-renderemailtemplate.md#renderemailtemplate) processed.                                                                                                                                                                                                                        |
| `mergedBody` | string                                                  | The text of the template body with the merge fields replaced with their corresponding values from Salesforce objects. The `whatId` and `whoId` fields on the request reference the Salesforce objects to use. The `mergedBody` field is populated only when the rendering of the template was successful (`success` is equal to `true`). If `success` is equal to `false`, `mergedBody` is null. |
| `success`    | boolean                                                 | Indicates whether a template body was successfully rendered (`true`) or not (`false`).                                                                                                                                                                                                                                                                                                           |

## RenderEmailTemplateError

An error that occurred when [renderEmailTemplate()](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-renderemailtemplate.md#renderemailtemplate) processed a template body.

| Name         | Type                                                                             | Description                                                                                                                                                                                                                                                     |
| ------------ | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fieldName`  | string[]                                                                         | The merge field that affected the error condition.                                                                                                                                                                                                              |
| `message`    | string                                                                           | Error message text.                                                                                                                                                                                                                                             |
| `offset`     | int                                                                              | The offset in the template body text of the merge field that caused the error. The offset is calculated as the number of characters from the start of the body text. The offset is -1 if it can’t be determined because of insufficient contextual information. |
| `statusCode` | [StatusCode](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode) | A code that characterizes the error. The full list of status codes is available in the WSDL file for your organization (see [Generating the WSDL File for Your Organization](https://developer.salesforce.com/docs/platform/api/quickstart/sforce-api-quickstart-steps-generate-wsdl.md)).                      |
