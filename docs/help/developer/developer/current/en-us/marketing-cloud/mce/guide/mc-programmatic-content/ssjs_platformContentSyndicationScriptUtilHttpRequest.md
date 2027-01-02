---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d3a9c71510412fbbee3c40a4340dca68e8c4d6cbffe5714b248a1589119ed2f
title: Script.Util.HttpRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformContentSyndicationScriptUtilHttpRequest.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentSyndicationScriptUtilHttpRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 204b8ef245fb2f12164fa04ecde6c43d08ae73fd2e0f06989a43d2e40a9c7e5e
products:
  - Marketing Cloud Engagement
---
# Script.Util.HttpRequest

Performs an HTTP request against a specified URL. When you use this request handler's `send()` method, it returns a [Script.Util.HttpResponse](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentSyndicationScriptUtilHttpResponse.md) that contains the response data. Unlike the HTTP request functions in the SSJS Core and Platform libraries, you can use this handler to perform other types of HTTP requests, such as PUT, PATCH, or DELETE.

This request handler works only with HTTP on port 80 and HTTPS on port 443.

## Syntax

`Script.Util.HttpRequest(1)`

## Function Properties

| Ordinal | Type   | Description                                    |
| ------- | ------ | ---------------------------------------------- |
| `1`     | String | Required. The URL to send the HTTP request to. |

## Methods

The `Script.Util.HttpRequest` request handler has the methods listed in this table.

| Method                      | Description                                                                                                     |
| --------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `clearHeaders()`            | Removes all custom headers for the request.                                                                     |
| `removeHeader(String)`      | Removes a specific custom header from the request.                                                              |
| `send()`                    | Sends the request and returns a `Script.Util.HttpRequest` object. This method times out after 30 seconds.       |
| `setHeader(String, String)` | Adds a custom header to the request. If you use this method to specify a header, content caching is turned off. |

**note:** The value of the `host` header is the domain of the URL that the request was sent to, and the value `content-length` is the number of bytes of data in the request body. You can't use the `setHeader()` method to modify these headers.

## Other Properties

The `Script.Util.HttpRequest` request handler has the configuration properties listed in this table.

| Property               | Type    | Description                                                                                                                                                                                                                                                                                                                 |
| ---------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `contentType`          | String  | The content type to use in requests, such as `application/json` or `application/x-www-form-urlencoded`.                                                                                                                                                                                                                     |
| `continueOnError`      | Boolean | Specifies how to handle errors. If the value is `true`, the request continues after receiving an error. If the value is `false`, the request produces an exception.                                                                                                                                                         |
| `emptyContentHandling` | Number  | Indicates what to do if the request doesn't return any content. Possible values: <ul><li>`0` - Continue</li><li>`1` - Stop the request</li><li>`2` - Continue to the next subscriber. This option applies only to email sends.</li></ul>The default value is `0`. Other values, including Boolean values, produce an error. |
| `encoding`             | String  | The content encoding to use in requests. The default value is `windows-1252`.                                                                                                                                                                                                                                               |
| `method`               | String  | The HTTP verb to use in the request. Possible values: <ul><li>`GET`</li><li>`DELETE`</li><li>`HEAD`</li><li>`OPTIONS`</li><li>`PATCH`</li><li>`POST`</li><li>`PUT`</li></ul>                                                                                                                                                |
| `postData`             | String  | The request body. This property is required for POST requests. You can set this property, but you can't read it. Reading it produces an error.                                                                                                                                                                              |
| `retries`              | Number  | The number of times to try the request. After the final attempt, the request throws an exception.                                                                                                                                                                                                                           |

## Examples

To use this request handler, initialize it and provide the destination URL. Next, specify the properties of the request, such as the HTTP method to use and the content of the request body.

### Send a PUT Request

This example issues a PUT request to a destination server.



```js
<script runat="server">
  /* Create an authentication string to pass as a request header */
  var token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyFDTijiOiIxMjM0NTYexAmp1e";
  var auth = "Bearer " + token;

  /* Specify the request body as a string */
  var requestBody = '{"email": "ralph.vasquez@example.com","customerKey": "b714fdda-4a05-483c-972c-e04c9452b3aa"}';

  try {
    /* Initialize the request handler */
    var request = new Script.Util.HttpRequest("https://www.example.com/put");

    /* Set request headers */
    request.setHeader("Authorization", auth);
    request.setHeader("sample-header", "HeaderValue");

    /* Configure the request properties */
    request.method = "PUT";
    request.encoding = "UTF-8";
    request.postData = requestBody;
    request.contentType = "application/json";

    /* Send the request */
    var response = request.send();

    /*  Format the response content as a string, and then parse the JSON in that
        string. This step is necessary to output the content of the
        Script.Util.HTTPResponse object. */
    var responseStr = String(response.content);
    var responseJSON = Platform.Function.ParseJSON(responseStr);

    /* Output the response body */
    Platform.Response.Write(Platform.Function.Stringify(responseJSON));
  } catch(e) {
    Platform.Response.Write(Platform.Function.Stringify(e));
  }
</script>
```

The example outputs the full body of the response received from the server.

### Get Current Promotion Content With Retries

This example requests the current promotion for a loyalty segment from a promotions service. It sets the `Accept` and `Authorization` request headers and then makes up to three attempts to retrieve the content. Because `continueOnError` is `true`, the request handler returns the response instead of throwing an error when every attempt fails, and the code shows a default headline.



```js
<script runat="server">
  var token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyFDTijiOiIxMjM0NTYexAmp1e";

  try {
    /* Initialize the request handler */
    var request = new Script.Util.HttpRequest("https://www.example.com/api/promotions/current?segment=loyalty");

    /* Request JSON, and authenticate with the promotions service */
    request.setHeader("Accept", "application/json");
    request.setHeader("Authorization", "Bearer " + token);

    /* Make up to three attempts, and return the response even if every attempt fails */
    request.method = "GET";
    request.retries = 3;
    request.continueOnError = true;

    /* Send the request */
    var response = request.send();

    if (response.statusCode == 200) {
      /* Assumes that the service returns a JSON object that has a headline property */
      var promotion = Platform.Function.ParseJSON(String(response.content));
      Platform.Response.Write("<h2>" + promotion.headline + "</h2>");
    } else {
      /* The service is unavailable, so display default content */
      Platform.Response.Write("<h2>Welcome back!</h2>");
    }
  } catch(e) {
    Platform.Response.Write(Platform.Function.Stringify(e));
  }
</script>
```

The example outputs the promotion headline or the default headline if the request fails.

### Send a Sign-Up Form With a POST Request

This example sends the data from a landing page sign-up form to an external system as form-encoded data. The `contentType` property specifies the format of the data in `postData`, and the `encoding` property specifies that the handler converts the request body to bytes by using UTF-8. Always set `contentType` when you set `postData`. The values in the form-encoded string must be percent-encoded.

```js
<script runat="server">
  try {
    /* Initialize the request handler */
    var request = new Script.Util.HttpRequest("https://www.example.com/api/leads");

    /* Configure the request properties */
    request.method = "POST";
    request.contentType = "application/x-www-form-urlencoded";
    request.encoding = "UTF-8";
    request.postData = "email=ralph.vasquez%40example.com&firstName=Ralph&source=spring-sale";

    /* Send the request. If the server returns an error status, the request handler throws an error. */
    var response = request.send();

    Platform.Response.Write("Thanks for signing up! Status code: " + response.statusCode);
  } catch(e) {
    Platform.Response.Write("We couldn't process your sign-up. Please try again.");
  }
</script>
```

The example outputs a confirmation message that includes the HTTP status code, such as `200`, that the server returned.

### Update a Subscriber's Preferences With a PATCH Request

This example updates only the email preferences of a contact in an external preference center. The code builds the request body as an object and then converts it to a JSON string by using `Platform.Function.Stringify()`.

```js
<script runat="server">
  /* Build the request body */
  var preferences = {
    "customerKey": "b714fdda-4a05-483c-972c-e04c9452b3aa",
    "emailOptIn": true,
    "frequency": "weekly"
  };

  try {
    /* Initialize the request handler */
    var request = new Script.Util.HttpRequest("https://www.example.com/api/preferences/b714fdda-4a05-483c-972c-e04c9452b3aa");

    /* Configure the request properties */
    request.method = "PATCH";
    request.contentType = "application/json";
    request.encoding = "UTF-8";
    request.postData = Platform.Function.Stringify(preferences);

    /* Send the request */
    var response = request.send();

    Platform.Response.Write("Preferences updated. Status code: " + response.statusCode);
  } catch(e) {
    Platform.Response.Write(Platform.Function.Stringify(e));
  }
</script>
```

The example outputs a confirmation message that includes the HTTP status code that the server returned.

### Manage Request Headers and Send a DELETE Request

This example reuses one request handler for two calls to a customer data service. The first call looks up a contact and sends an `X-Campaign-Id` header along with the `Authorization` header. Before the second call, the code uses `removeHeader()` to remove the campaign header and then deletes the contact with a DELETE request. After the last call, `clearHeaders()` removes all remaining headers, including the credentials, from the handler.



```js
<script runat="server">
  var token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyFDTijiOiIxMjM0NTYexAmp1e";

  try {
    /* Initialize the request handler */
    var request = new Script.Util.HttpRequest("https://www.example.com/api/contacts/b714fdda-4a05-483c-972c-e04c9452b3aa");

    /* Set the request headers for the lookup */
    request.setHeader("Authorization", "Bearer " + token);
    request.setHeader("X-Campaign-Id", "spring-sale");

    /* Look up the contact */
    request.method = "GET";
    var lookup = request.send();
    Platform.Response.Write("Lookup status code: " + lookup.statusCode + "<br>");

    /* The delete call doesn't need the campaign header */
    request.removeHeader("X-Campaign-Id");

    /* Delete the contact */
    request.method = "DELETE";
    var deletion = request.send();
    Platform.Response.Write("Delete status code: " + deletion.statusCode + "<br>");

    /* Remove all remaining headers from the handler */
    request.clearHeaders();
  } catch(e) {
    Platform.Response.Write(Platform.Function.Stringify(e));
  }
</script>
```

The example outputs the HTTP status code that the server returned for each call.

### Check a Landing Page Before Linking to It

This example sends a HEAD request, which returns the response headers and status code but no content, to check that a landing page is available before showing a link to the landing page. Because `continueOnError` is `true`, the request handler returns the response instead of throwing an error when the page returns an error status code, such as `404`.

```js
<script runat="server">
  try {
    /* Initialize the request handler */
    var request = new Script.Util.HttpRequest("https://www.example.com/spring-sale");

    /* Request only the headers, and return the response even if the page returns an error */
    request.method = "HEAD";
    request.continueOnError = true;

    /* Send the request */
    var response = request.send();

    if (response.statusCode == 200) {
      Platform.Response.Write('<a href="https://www.example.com/spring-sale">Shop the spring sale</a>');
    } else {
      Platform.Response.Write('<a href="https://www.example.com">Visit our store</a>');
    }
  } catch(e) {
    Platform.Response.Write(Platform.Function.Stringify(e));
  }
</script>
```

If the page is available, this example outputs a link to the landing page. If the landing page is unavailable, the example returns a link to the home page.

### Skip Subscribers When Personalized Content Is Empty

This example retrieves product recommendations for a subscriber in an email. The value of the `emptyContentHandling` property is `2`, so if the server returns empty content, Marketing Cloud Engagement skips that subscriber and doesn't send the email to them. The `emptyContentHandling` and `retries` properties apply only to GET requests. The skip behavior applies only when the code runs during an email send.

```js
<script runat="server">
  /* Get the subscriber key from an AMPscript variable that an earlier AMPscript block sets,
    such as %%[ SET @subscriberKey = _subscriberkey ]%% */
  var subscriberKey = Platform.Variable.GetValue("@subscriberKey");

  try {
    /* Initialize the request handler */
    var request = new Script.Util.HttpRequest("https://www.example.com/api/recommendations?subscriber=" + subscriberKey);

    /* Make up to two attempts, and skip the subscriber if the response is empty */
    request.method = "GET";
    request.retries = 2;
    request.emptyContentHandling = 2;
    request.continueOnError = true;

    /* Send the request */
    var response = request.send();

    /* Make the recommendations available to the email as an AMPscript variable */
    if (response.statusCode == 200) {
      Platform.Variable.SetValue("@recommendations", String(response.content));
    } else {
      Platform.Variable.SetValue("@recommendations", "");
    }
  } catch(e) {
    Platform.Variable.SetValue("@recommendations", "");
  }
</script>
```

The example stores the recommendations in the `@recommendations` variable, which the email can output with `%%=v(@recommendations)=%%`.

## See Also

- [Script.Util.HttpGet](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentSyndicationScriptUtilHttpGet.md)
- [Script.Util.HttpResponse](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentSyndicationScriptUtilHttpResponse.md)
