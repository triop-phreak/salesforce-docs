---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a5a10765eb5231639b2d012cb51695f9dca955472551e7a1f27d5d2e91fbede
title: Basic Retrieves via WSProxy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_WSProxy_basic_retrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_WSProxy_basic_retrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cafcf274a57a87f23b38930400bdaeee28acbf47ec57ae749dab79f76259c74f
products:
  - Marketing Cloud Engagement
---
# Basic Retrieves via WSProxy

The `WSProxy()` object offers several retrieve options. The simplest option takes the type of object as the first parameter and an array of object property names to retrieve. More advanced calls use simple or complex filters.

## Examples

These examples show how to use the `retrieve()` method to get data extensions without a filter, with a filter, and from all accounts.

### Retrieve the First Page of Data Extensions

This example returns a page of data extensions without any filtering. The number of items per page varies depending on the type of item in the request and the configuration of your account.

```js
var prox = new Script.Util.WSProxy();
var cols = ["Name", "CustomerKey", "CategoryID", "IsSendable"];
var data = prox.retrieve("DataExtension", cols);
```

The response is an object with `Status`, `RequestID`, `Results`, and `HasMoreRows` properties. If the value of the `HasMoreRows` property is `true`, there are more matching results. To retrieve more data, [paginate through the results](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_WSProxy_advanced_retrieve.md).

```json
{
    "Status": "OK",
    "RequestID": "fb768ddc-6670-4183-8b9d-4f0d5518bb2e",
    "Results": [...],
    "HasMoreRows": false
}
```

### Filter the List of Data Extensions

To filter the list of data extensions returned, add a third parameter to the function that contains a retrieve filter query. This filter specification is identical to the filter used by the SSJS Core library.

This example includes a simple filter looking for data extensions where the value of `CustomerKey` is `ArtistsDE`.

```js
var prox = new Script.Util.WSProxy();
var cols = ["Name", "CustomerKey", "CategoryID", "IsSendable"];
var filter = {
  Property: "CustomerKey",
  SimpleOperator: "equals",
  Value: "ArtistsDE",
};
var desc = prox.retrieve("DataExtension", cols, filter);
```

This example includes a complex filter that searches for data extensions where the value of `CustomerKey` is `ArtistsDE` or the value of `Name` is `LikeCounter`.

```js
var prox = new Script.Util.WSProxy();
var cols = ["Name", "CustomerKey", "CategoryID", "IsSendable"];
var filter = {
  LeftOperand: {
    Property: "CustomerKey",
    SimpleOperator: "equals",
    Value: "ArtistsDE",
  },
  LogicalOperator: "OR",
  RightOperand: {
    Property: "Name",
    SimpleOperator: "equals",
    Value: "LikeCounter",
  },
};
var desc = prox.retrieve("DataExtension", cols, filter);
```

### Retrieve from All Accounts

This example uses a parameter called `queryAllAccounts` to retrieve data from all accounts.

```js
var prox = new Script.Util.WSProxy();
var queryAllAccounts = true;
var cols = ["Name", "CustomerKey", "CategoryID", "IsSendable"];
var filter = {
  Property: "CustomerKey",
  SimpleOperator: "equals",
  Value: "ArtistsDE",
};
var desc = prox.retrieve("DataExtension", cols, filter, queryAllAccounts);
```
