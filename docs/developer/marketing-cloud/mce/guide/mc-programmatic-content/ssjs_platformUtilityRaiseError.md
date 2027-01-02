---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6da92c996da702d6c4081bf62cd184bf4fa786ac634df4e21440ddef6f6a7c3d
title: Platform.Function.RaiseError()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformUtilityRaiseError.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformUtilityRaiseError.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bb8b435da2210fa697316b7a3eb509a93f0f6639b1e3f359f41ebdb21a7d1f2
products:
  - Marketing Cloud Engagement
---
# Platform.Function.RaiseError()

Pass an error message if an error occurs.

## Syntax

`RaiseError(1, 2, 3, 4)`

## Properties

| Ordinal | Type    | Description                                                                                                                                                                                                                                      |
| ------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `1`     | String  | Required. The error message to pass.                                                                                                                                                                                                             |
| `2`     | Boolean | Indicates whether the error applies to the current message recipient or the entire send job. If the value is `true`, the error applies only to the current message recipient. If the value is `false`, the error applies to the entire send job. |
| `3`     | String  | A user-defined error code. Use this property to provide a short description of the error.                                                                                                                                                        |
| `4`     | Number  | A user-defined error number. Use this property to provide an error code for reference purposes.                                                                                                                                                  |

On a CloudPages page, catch the error with a `try`/`catch` block. The caught error object exposes the error message. The error code and error number that you pass to the function aren't available on the caught error object.

## Example

This code example attempts to set the value of a variable based on the first name attribute of the recipient. If the attribute isn't found, the code logs the error to a data extension and raises an exception.

```js
<script runat="server">
  var dataExt = "FailedSendLog";

  // Specify the values to log in the data extension.
  var logAttributes = {
    Names: [
      "JobID",
      "EmailName",
      "SubscriberKey",
      "EmailAddress"
    ],
    Values: [
      jobid,
      emailname_,
      _subscriberkey,
      emailaddr
    ]
  };

  // Set the value of the firstName variable.
  try {
    var firstName = Platform.Recipient.GetAttributeValue("FirstName");
  } catch(e) {
    Platform.Response.Write(Platform.Function.Stringify(e));
  };

  if (!firstName) {
    try {
      // Log the error to a data extension before raising an error. This isn't
      // required, but it's a good practice because it helps troubleshoot
      // problems.
      Platform.Function.InsertDE(
        dataExt,
        logAttributes.Names,
        logAttributes.Values
      );

      // Raise the error. The second operand indicates that the exception applies
      // only to the current recipient rather than the entire job.
      Platform.Function.RaiseError(
        "First name missing",
        true,
        "Unable to obtain the first name attribute.",
        100
      );
    } catch(e) {
      Platform.Response.Write(Platform.Function.Stringify(e));
    };
  };
</script>
```
