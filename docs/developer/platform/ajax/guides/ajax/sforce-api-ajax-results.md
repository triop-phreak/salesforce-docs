---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4c27f9f594f9b7096a9064fa94cd298363c897e4df8eacb78c9d66aeee72f94
title: Processing Results
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-results.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-results.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76f9eeb5c4608d7b2720ca5fe0f6247dc98f0c7e3a17ffe9bea9fd7f74d3fe9a
products:
  - Salesforce Platform
---

# Processing Results

You can process the results of a query that returns enough rows to require `queryMore` and `queryLocator`, much as you do now, iterating across the results:

```javascript
    var result = sforce.connection.query("select name, id from account");
    var queryMore = true;
    while (queryMore) {
        var records = result.getArray("records");
        for (var i = 0; i < records.length; i++) {
            //process records[i]
        }
        if (result.getBoolean("done")) {
            queryMore = false;
        } else {
            result = sforce.connection.queryMore(result.queryLocator);
        }
    }
 

```

However, the AJAX Toolkit provides the `QueryResultIterator` object so that you can easily iterate through results without invoking `queryMore` and `queryLocator`. If you are experienced with the API and JavaScript, see [QueryResultIterator](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-queryresultiterator.md).

For other calls, you must handle the batching of up to 200 records at a time yourself. For example, the following sample shows how to batch files for a `create()` call:

```javascript
var accounts = [];

for (var i=0; i<10; i++) {
    var account = new sforce.SObject("Account");
    account.Name = "my new account " + i;
    accounts.push(account);
    }

var result = sforce.connection.create(accounts);

var sb = "";

for (var i=0; i<result.length; i++) {
    if (result[i].getBoolean("success")) {
    sb += "\n new account created with id " + result[i].id;
    } else {
    sb += "\n failed to create account " + result[i];
    }
}

alert("Result : " + sb);

```

For more examples, see [Examples of Synchronous Calls](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-more-samples.md).

