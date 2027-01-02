---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32dfa3b2e48583bb088a64ae9fcc32d8feb9bf73ebadcfd6efc6b7e68ad62b9f
title: SetObjectProperty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformAPISetObjectProperty.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPISetObjectProperty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6977f791e93146ff2c74b5a1bcdc49b035de51352789be4e80a08e074a2ee61d
products:
  - Marketing Cloud Engagement
---
# SetObjectProperty

Sets the value of a property on a specified API object.

This function returns `null`.

## Syntax

`SetObjectProperty(1, 2, 3)`

## Properties

| Ordinal | Type                                      | Description                                                                                                                                                                       |
| ------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `1`     | String                                    | Required. The name of the object to set a property on.                                                                                                                            |
| `2`     | String                                    | Required. The name of the property to specify a value for. The name is case-sensitive and must be a property of the object's API type. If it isn't, the function throws an error. |
| `3`     | String, Number, Boolean, Date, API Object | Required. The value to assign to the property.                                                                                                                                    |

## Example

This code example uses the [Platform.Function.InvokeRetrieve](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPIInvokeRetrieve.md) function to perform an API call. The example uses the `Platform.Function.SetObjectProperty` function to specify several properties in the API request, such as the type of object to retrieve and the values of a filter that's applied to the request. The example uses a filter to retrieve all emails that are associated with a specific account ID.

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

The output of this example includes the status of the request, the request ID, and a list of emails that matched the filter criteria.

```text
Status: OK
RequestID: 11d254b9-f4d3-4f05-8b6e-5885ddc0901e
[1122334] Major Release Announcement for version 2.0
[1122335] Minor Release Announcement (version 2.0.1)
[1122336] Minor Release Announcement (version 2.0.2)
```
