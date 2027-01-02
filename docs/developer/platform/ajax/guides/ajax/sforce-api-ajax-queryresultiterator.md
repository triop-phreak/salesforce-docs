---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56d0c9f3559cf230c0cd3e74c5d68c26e417dc27033ec28bcf331bf2b19772ad
title: QueryResultIterator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-queryresultiterator.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-queryresultiterator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 086c897903e9aa56b0ed1b5c3ba6af7ad64b49308f29775a414e96e30005bc9a
products:
  - Salesforce Platform
---

# QueryResultIterator

Iterate over query results returned by the AJAX Toolkit without invoking `queryMore` and `queryLocator`.

```javascript
    var result = sforce.connection.query("select id, name from account");
    var it = new sforce.QueryResultIterator(result);

    while (it.hasNext()) {
        var account = it.next();
        sforce.debug.log(account.Name);
    }

```

1.  The `sforce.connection.query` method returns a QueryResult object.
2.  A QueryResultIterator object is created and passed the QueryResult object.
3.  The code iterates through the records.

