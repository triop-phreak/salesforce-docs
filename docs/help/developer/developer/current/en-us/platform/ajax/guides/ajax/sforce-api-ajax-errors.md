---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 856ad35dd17a384ae52208dab8162a0f205c49d871a98ae6430effa0026b2710
title: Error Handling with the AJAX Toolkit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-errors.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-errors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43ae76362321c34bb13720e03369b38ca325dcdf2a9c40f0aaa3498c6ed308d4
products:
  - Salesforce Platform
---

# Error Handling with the AJAX Toolkit

The AJAX Toolkit provides the ability to handle errors for synchronous and asynchronous calls.

## Error Handling for Synchronous Calls

If the API call fails, then the AJAX Toolkit throws an exception. The exception contains all the available error information. For example:

```html
<html>
<head>
    <script src="/soap/ajax/68.0/connection.js" type="text/javascript"></script>
 
    <script>
 
        function setupPage() {
            var output = document.getElementById("output");
            var startTime = new Date().getTime()

             try {
                var queryResult = sforce.connection.query("Select Id, Name, Industry From  
                     Account order by Industry limit 30");
                layoutResults(queryResult, output, startTime);
            } catch(error) {
                queryFailed(error, output);
            }
        }
 
        function queryFailed(error, out) {
            out.innerHTML = "<font color=red>An error has occurred:</font> <p>" + error;
        }
 
        function layoutResults(queryResult, out, startTime) {
            var timeTaken = new Date().getTime() - startTime;
 
            if (queryResult.size > 0) {
                var output = "";
                var records = queryResult.getArray('records');
 
                for (var i = 0; i < records.length; i++) {
                    var account = records[i];
                    output += account.Id + " " + account.Name + " [Industry - "  
                         + account.Industry + "]<BR>";
                }
 
                out.innerHTML = output + "<BR> query complexted in: " + timeTaken + " ms.";
            } else {
                out.innerHTML = "No records matched.";
            }
        }
 
    </script>
</head>

 <body onload="setupPage()">
<div id="output"></div>
</body>
</html>

```

## Error Handling for Asynchronous Calls

For asynchronous calls, the `onFailure` property of the asynchronous object is called. For example:

```javascript
connection.query("Select Name From Account", 
   {onSuccess: displayResult,
       onFailure: queryFailed});

function displayResult(result){}
function queryFailed(error){}
```

If the `onFailure` property was not defined, the AJAX Toolkit pops up a new read-only browser window showing the error.

