---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28f43f800292b34917e83ace0f850f1856b482602bc3e6c8ff216fbe3f640342
title: Script.Util.HttpResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformContentSyndicationScriptUtilHttpResponse.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentSyndicationScriptUtilHttpResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f77373ccbb9bfe0d6ac1a49c8eb87e6839e0963156e5ce231302cb509a0b3ce
products:
  - Marketing Cloud Engagement
---
# Script.Util.HttpResponse

An object that contains information about an HTTP response. This object is returned by calling the `send()` method of the [Script.Util.HttpGet](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentSyndicationScriptUtilHttpGet.md) and [Script.Util.HttpRequest](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentSyndicationScriptUtilHttpRequest.md) request handlers.

## Properties

The `Script.Util.HttpResponse` has the properties listed in this table.

| Property       | Type   | Description                                                                                                                                                                                                                                                                                                                                                                  |
| -------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `content`      | String | The content body returned in the response.                                                                                                                                                                                                                                                                                                                                   |
| `contentType`  | String | The value of the `Content-Type` header returned in the response, such as `application/json; charset=utf-8`. For `Script.Util.HttpGet`, the value is `null` when the request succeeds.                                                                                                                                                                                        |
| `encoding`     | String | The value of the `Content-Encoding` header returned in the response, such as `gzip`. This property doesn't contain the character set, which is part of `contentType`. For `Script.Util.HttpGet`, the value is `null`.                                                                                                                                                        |
| `errorMessage` | String | The value is always `null`.                                                                                                                                                                                                                                                                                                                                                  |
| `headers`      | Object | An object that contains the headers in the response. For `Script.Util.HttpGet`, the object is empty.                                                                                                                                                                                                                                                                         |
| `returnStatus` | Number | A value that indicates the status of the request. Possible values: <ul><li>`0` - OK</li><li>`-1` - Empty URL</li><li>`-2` - Call failed</li><li>`-3` - Call succeeded with empty content. For `Script.Util.HttpRequest`, only GET requests return this value.</li></ul>If `continueOnError` is `false`, the values `-1` and `-2` produce an exception instead of a response. |
| `statusCode`   | Number | The HTTP status code that the request returned, such as `200` or `404`. For `Script.Util.HttpGet`, the value is `200` when the request succeeds. If `continueOnError` is `false`, an error status code produces an exception instead of a response. If the request doesn't receive a response, the value is `0`.                                                             |

## Methods

The `Script.Util.HttpResponse` object has the method listed in this table.

| Method              | Description                                         |
| ------------------- | --------------------------------------------------- |
| `getHeader(String)` | Returns the value of the specified response header. |

## Usage

This example shows how to reference the properties of a `Script.Util.HttpResponse` object returned by the `Script.Util.HttpRequest()` request handler.

```js
<script runat="server">
  /* Specify the request body as a string */
  var requestBody = '{"email": "ralph.vasquez@example.com","customerKey": "b714fdda-4a05-483c-972c-e04c9452b3aa"}';

  try {
    /* Initialize the request handler */
    var request = new Script.Util.HttpRequest("https://www.example.com/put");

    /* Configure the request properties */
    request.method = "PUT";
    request.encoding = "UTF-8";
    request.postData = requestBody;
    request.contentType = "application/json";

    /* Send the request */
    var response = request.send();

    /* Get the properties of the Script.Util.HttpResponse object */
    var responseData = {
      "Content": String(response.content),
      "ContentType": response.contentType,
      "Encoding": response.encoding,
      "Headers": response.headers,
      "ReturnStatus": response.returnStatus,
      "StatusCode": response.statusCode
    };

    /* Output the response data */
    for (var i in responseData) {
      Platform.Response.Write(i + ": " + responseData[i] + "<br/>");
    }
  } catch(e) {
    Platform.Response.Write(Platform.Function.Stringify(e));
  }
</script>
```

## See Also

- [Script.Util.HttpGet](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentSyndicationScriptUtilHttpGet.md)
- [Script.Util.HttpRequest](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentSyndicationScriptUtilHttpRequest.md)
