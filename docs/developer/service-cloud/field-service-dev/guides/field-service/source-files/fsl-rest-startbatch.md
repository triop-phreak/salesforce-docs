---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95bd241bc75baf54e419df2869a068cd3e3684a606087b9b8cf86cd549090050
title: Start Batch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/fsl-rest-startbatch.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-rest-startbatch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f468b872c4ff48c0ba05459572b7eeb3f087510c6d3e0cc4c15c302e6cb00c24
products:
  - Field Service
---

# Start Batch

Creates service appointment bundles automatically. The resource uses appointment bundle policies that are marked for automatic bundling. Service appointments that are already bundled manually stay untouched by this API. The resource returns the success or failure message of starting the batch process of automatic bundling. This API is not supported in Gov Cloud. This endpoint is available in version 54.0 and later of the Salesforce API.

## Add a Remote Site

1. From Setup, in the Quick Find box, enter `Security`, and then select **Remote Site Settings**.

2. Click **New Remote Site**.

3. Enter a name.

4. For Remote Site URL, enter `https://api.salesforce.com/`

5. Save your changes.

## Syntax

**URI**: `HOST/bundleflow/api/v1.0/startbatch`

Where `HOST` is a variable.

**Format**: JSON

**HTTP Method**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

If the authentication token isn’t valid, a 401 HTTP status is returned.

**Headers**:

-   `request.setHeader('x-sfdc-tenant-id', 'core/prod/ORG-ID_18_Characters');`—Field Service functional domain
-   `sf_api_version`—Salesforce API version. Minimum version is 53.0.
-   `Authorization`—Authorization token.
-   `Content-Type`—File format. Valid value is `JSON`.
-   `Referer`—Org domain URL.

## Request Body

The request body contains these properties.

|Field|Type|Description|
|-----|----|-----------|
|`operation`|String|The bundling operation. Valid value: `start-batch-processing`.|

## Example

This example shows an automated bundling request of service appointments.

```nolang
{
    "operation": "start-batch-processing"
}
```

## Response Body

The response body contains these properties.

|Field|Type|Description|
|-----|----|-----------|
|`httpStatus`|Number|Response HTTP status.|
|`statusDescription`|String|Response status description.|
|`responsePayload`|String|Message about the batch status. If it’s successful, the payload is null. If the batch bundling fails, the payload shows an error message, such as, "Wrong API version" or "Failed to start batch agent".|
|`messageCode`|Number|Message code is always 0.|
|`messageAdditionalInfo`|String|More information provided by Salesforce.|

## Example: Successful Response

This example shows the output of a batch process of automatic bundling that started successfully.

```nolang
{
   "httpStatus":200,
   "statusDescription":null,
   "responsePayload":null,
   "messageCode":"NONE"}
}
```

## Example: Fail Response

This example shows the output of a batch process that failed to start because the operation parameter of the request is `null` or empty.

```nolang
{
   "httpStatus":400,
   "statusDescription":null,
   "responsePayload":"Failed to start batch agent",
   "messageCode":"NONE"
   "messageAdditionalInfo": ""
}
```

