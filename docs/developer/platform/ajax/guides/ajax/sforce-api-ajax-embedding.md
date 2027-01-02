---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 280f3ba22f484e2036ca0a050c665a7ed8bcd169bdbdcc6a001f57cc78517c64
title: Embedding API Calls in JavaScript
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-embedding.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-embedding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b68dea8032d923d83e820f414acf500aead2ac89ff57e368bd919eb4c3ab02e
products:
  - Salesforce Platform
---

# Embedding API Calls in JavaScript

After you have made the toolkit available using the procedure in [Connecting to the API](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-connecting.md), you can write the JavaScript code that contains your API calls and processing. Be sure to check the [SOAP API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/) for information about each call that you wish to use. The syntax for calls is different in the AJAX Toolkit; for details see [API Calls and the AJAX Toolkit](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-calls.md).

The following example shows a simple synchronized call that you can issue after connecting. This query returns the `Name` and `Id` for every `User` and writes them to the log.

```javascript
  result = sforce.connection.query("Select Name, Id from User");
  records = result.getArray("records");
 
  for (var i=0; i< records.length; i++) {
    var record = records[i];
    log(record.Name + " -- " + record.Id);
  }

```

We recommend that you wrap your JavaScript code so that the entire HTML page is rendered by the browser before the code executes, to avoid errors. For example:

```html
<body onload="setupPage();">
     <div id="output"></div>
</body>
```

When you specify `setupPage()` in the `body onload`, the browser initializes all HTML elements before it calls `setupPage()`.

For example, the following code could be added to a Visualforce page to retrieve data:

```html
<script type="text/javascript">
    function setupPage() {
           sforce.connection.query("Select Id, Name, Industry From Account order by Industry",
           {onSuccess : layoutResults,
            onFailure : queryFailed,
            source : {
                      output : document.getElementById("output"),
                      startTime : new Date().getTime()
                     }
           });
       }
</script>

```

The API interaction in the code above is accomplished in the first line of the `setupPage` function. A SOQL statement specifies what data to return. For more information about the `source` context variable, see [source Context Variable](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-source-context-variable.md).

After fetching the data in this example, you should handle error conditions, for example:

```javascript
       function queryFailed(error, source) {
       source.output.innerHTML = "<font color "red">
                An error has occurred: </font> <p>" + error;
       }

```

For more about error handling, see [Error Handling with the AJAX Toolkit](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-errors.md).

Use a callback function to handle the results of this asynchronous call. A callback function is a function that is passed by reference to the AJAX Toolkit. The AJAX Toolkit calls the callback function under defined conditions, for example, upon completion. For more information about callback function syntax, see [API Calls and the AJAX Toolkit](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-calls.md).

For example, the following code verifies that at least one result was returned, and iterates through the result set if it exists:

```javascript
/**
* This method will be called when the toolkit receives a successful
* response from the server.
* @queryResult - result that server returned
* @source - state passed into the query method call.
*/

function layoutResults(queryResult, source) {

     if (queryResult.size > 0) {
     var output = "";

     //get the records array
     var records = queryResult.getArray('records');

     //loop through the records and construct html string
     for (var i = 0; i < records.length; i++) {
          var account = records[i];
          output += account.Id + " " + account.Name +
          " [Industry - " + account.Industry + "]<br>";
     }

     //render the generated html string
     source.output.innerHTML = output;
     }
}
```

A suggested best practice is to use JavaScript `onFailure` as the callback function for failure conditions and JavaScript `onSuccess` for processing results that are successfully returned.

For more information about embedding API calls in JavaScript with the AJAX Toolkit, especially the differences in syntax and availability of asynchronous calls, see [API Calls and the AJAX Toolkit](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-calls.md).

