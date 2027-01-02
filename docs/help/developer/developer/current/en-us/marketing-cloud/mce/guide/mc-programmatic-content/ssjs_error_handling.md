---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f5a72989b026dfcad6b6381adb29c3266f33b4a8dd257dacc9f5280da7dd427
title: Validate Your Server-Side JavaScript using WSProxy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_error_handling.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_error_handling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95a5d370096ac618baa2166b9cf43058d068518db8123b0dd85f366532d6f9f1
products:
  - Marketing Cloud Engagement
---
# Validate Your Server-Side JavaScript using WSProxy

Script activity completes successfully unless an unhandled exception or execution timeout prevents the script from running to completion. Write defensive code and consider good error handling strategies to ensure that Script activities complete or fail as expected.

## Unhandled Parameters

Without any intervention, raising an error causes the Script activity to fail.


```js
<script runat="server">
  raise "This is an error!";
</script>
```

## Try/Catch Block

Use a try/catch block to handle expected errors. Errors handled in a catch block do not cause the Script activity to fail. This allows the script to take action to potentially recover from error or to log the problem for later troubleshooting. For example, a logging data extension could be created to store error timestamps, messages, and other helpful information. The catch block is an opportunity to collect error details and write them to a logging data extension. When using this type of data extension, the data should be cleaned up by a data retention policy on the data extension and reviewed regularly.

```js
<script runat="server">
  try {
    raise "This is an error!";
  }
  catch {
    // error handling logic
  }
</script>

```

## WSProxy Results

WSProxy errors are reported using a status field on the result instead of raising an exception. Use the ErrorUtil.ThrowWSProxyError function to throw an exception based on the result status.


```js
<script runat="server">
  Platform.Load('core', '1'); 
  var api = new Script.Util.WSProxy(); 
  var customerKey = "0b744ffa-bab5-458d-9e7d-fb05a7873380";
  var result = api.retrieve(
      "DataExtensionObject[" + customerKey + "]", 
      [ "FirstName", "LastName", "EmailAddress" ]);
  ErrorUtil.ThrowWSProxyError(result);
</script>
```

If raising an exception isn't necessary for handling the error, inspect the status and handle the error with custom logic.


```js
<script runat="server">
  Platform.Load('core', '1'); 
  var api = new Script.Util.WSProxy(); 
  var customerKey = "939cd092-f977-4814-829f-3327dddf8210"; 
  var result = api.retrieve(
      "DataExtensionObject[" + customerKey + "]", 
      [ "FirstName", "LastName", "EmailAddress" ] );
  if(result['Status'].substring(0,6) == 'Error:'){
    // custom error handling logic
  }
  else {
    // process results for successful requests
  }
</script>
```

## Memory Considerations

Errors can occur due to resource constraints in the execution environment. A script activity will fail if it requires more than 6GB of memory. Be wary of failures due to loading large datasets from remote APIs or loading an entire dataset into a local variable. The best way to process large amounts of data is through batching. In batching, the data can be processed by loading a small chunk of data into memory and processing the data. Then, that data can be released, and another can be loaded for processing. It is crucial to load and process the data in chunks rather than loading the data in chunks and then processing the whole dataset together as shown in the example below.

```js
<script runat="server">
	var soap_proxy = new Script.Util.WSProxy();

	var retrieve_columns = [
		"FirstName",
		"LastName",
		"EmailAddress"
	];

	var moreData = true;
	var requestID = null;
	var request = null;

	while(moreData) {
		moreData = false;

		if(requestID) {
      config.props.ContinueRequest = requestID;
      var request = soap_proxy.retrieve("DataExtensionObject[DataExtensionName]",
          retrieve_columns, null, { BatchSize: 300 }, { QueryAllAccounts: false });
    }

		if (request) {
			moreData = request.HasMoreRows;
			requestID = req.RequestID;

			for (var k in request.Results) {
				// process batch of data
			}
		}
	}
</script>
```
