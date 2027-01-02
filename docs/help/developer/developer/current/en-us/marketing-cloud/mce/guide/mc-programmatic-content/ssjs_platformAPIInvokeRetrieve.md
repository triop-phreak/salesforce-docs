---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbf287b54ac94c57d04519cdcef0a13aea810c56c8519fb74d18f9925eada6ed
title: InvokeRetrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformAPIInvokeRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPIInvokeRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84a20a6dae0cdea85c41410f7b8f3a3f6ce2678539ff9c24c7512282a59bfb33
products:
  - Marketing Cloud Engagement
---
# InvokeRetrieve

Invokes the Retrieve method on the specified object. Returns an array of result objects.

## Syntax

`InvokeRetrieve(1, 2)`

## Function Properties

| Ordinal | Type   | Description                                                                  |
| ------- | ------ | ---------------------------------------------------------------------------- |
| **1**   | string | Required. The object on which to perform the Retrieve method.                |
| **2**   | array  | Required. An array that contains the status and `RequestID` of the API call. |

## Example

This example uses `InvokeRetrieve` to retrieve all emails that are associated with a specific account ID. The `StatusAndRequestID` array holds the status and request ID of the API call.

```js
<script runat="server">

  // Create an API RetrieveRequest.
  var RetrieveRequest = Platform.Function.CreateObject("RetrieveRequest");

  // Create a variable to store the result of the RetrieveRequest.
  var StatusAndRequestID = [0,0];

  // Specify the object type for the retrieve request.
  Platform.Function.SetObjectProperty(RetrieveRequest, "ObjectType", "Email");

  // Specify the columns to retrieve for the specified object type.
  Platform.Function.AddObjectArrayItem(RetrieveRequest, "Properties", "Email.Name");
  Platform.Function.AddObjectArrayItem(RetrieveRequest, "Properties", "Email.ID");

  // Create a SimpleFilterPart to apply to the API request.
  var RetrieveFilter = Platform.Function.CreateObject("SimpleFilterPart");

  // Filter objects based on account ID.
  Platform.Function.SetObjectProperty(RetrieveFilter, "Property", "Client.ID");
  Platform.Function.SetObjectProperty(RetrieveFilter, "SimpleOperator", "equals");
  Platform.Function.AddObjectArrayItem(RetrieveFilter, "Value", "11223");

  // Add the filter to the RetrieveRequest.
  Platform.Function.SetObjectProperty(RetrieveRequest, "Filter", RetrieveFilter);

  // Perform the request.
  var Emails = Platform.Function.InvokeRetrieve(RetrieveRequest, StatusAndRequestID);

  // Output the status and ID for the request.
  Platform.Response.Write("Status: " + StatusAndRequestID[0] + "<br/>");
  Platform.Response.Write("RequestID: " + StatusAndRequestID[1] + "<br/>");

  // Iterate through the results. Output the ID and name of each object in the result.
  for ( var c = 0 ; c < Emails.length ; c ++ ) {
      Platform.Response.Write("[" + Emails[c].ID + "] ");
      Platform.Response.Write(Emails[c].Name + "<br/>");
  };
</script>
```

The response includes the status and ID of the request, as well as a list of all emails that matched the filter criteria.

```text
Status: OK
RequestID: 11d254b9-f4d3-4f05-8b6e-5885ddc0901e
[1122334] Major Release Announcement for version 2.0
[1122335] Minor Release Announcement (version 2.0.1)
[1122336] Minor Release Announcement (version 2.0.2)
```
