---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: adbeb28d575daa4e4087d8c3d5953ad360d7d77e81ff19cd8230566a7d9953de
title: Examples of Asynchronous Calls
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-more-samples-asynch.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-more-samples-asynch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10410b48aef74ce686bfd3cb4d483027e4f486b8c9f746b4cca6005041dab39e
products:
  - Salesforce Platform
---

# Examples of Asynchronous Calls

`query` Example:

```javascript
  var result = sforce.connection.query("Select Name,Id from User", {
      onSuccess : success,
      onFailure : failure
    });
 
  function success(result) {
    var records = result.getArray("records");
 
    for (var i=0; i<records.length; i++) {
      var record = records[i];
      log(record.Name + " -- " + record.Id);
    }
  }
 
  function failure(error) {
    log("An error has occurred " + error);
  }

```

`query` Inline Function Example:

```javascript
  var result = sforce.connection.query("Select Name,Id from User", {
      onSuccess : function(result) {
         var records = result.getArray("records");
 
         for (var i=0; i<records.length; i++) {
           var record = records[i];
           log(record.Name + " -- " + record.Id);
         }
      },
      onFailure : function(error) {
        log("An error has occurred " + error);
      }
  });
 

```

`query` With `LIMIT` Example:

```javascript
  var result = sforce.connection.query("Select Name, Id from Account 
          order by Name limit 10", {
    onSuccess : success, onFailure : failure});
 
  function success(result) {
    var it = new sforce.QueryResultIterator(result);
    while(it.hasNext()){
      var record = it.next();
      log(record.Name + " -- " + record.Id);
    }
  }
 
  function failure(error) {
    log("An error has occurred " + error);
  }

```

`queryResultIterator` Example:

```javascript
  var result = sforce.connection.query("Select Name,Id from User", {
    onSuccess : success, onFailure : failure});
 
  function success(result) {
    var it = new sforce.QueryResultIterator(result);
    while(it.hasNext()){
      var record = it.next();
      log(record.Name + " -- " + record.Id);
    }
  }
 
  function failure(error) {
    log("An error has occurred " + error);
  }

```

`queryMore` Example:

```javascript
  sforce.connection.query("Select Name,Id from Account", {
      onSuccess : success, onFailure : log });
 
  function success(result) {
    var records = result.getArray("records");
 
    var sb = new sforce.StringBuffer();
    for (var i=0; i<records.length; i++) {
      var record = records[i];
      sb.append(record.Name).append(",");
    }
 
    log(records.length);
    log(sb.toString());
 
    if (result.queryLocator) {
      sforce.connection.queryMore(result.queryLocator, {
          onSuccess : success, onFailure : log});
    }
  }

```

`create` Example:

```javascript
  var account = new sforce.SObject("Account");
  account.Name = "my new account";
 
  sforce.connection.create([account],
    {onSuccess : success, onFailure : failed});
 
  function success(result) {
    if (result[0].getBoolean("success")) {
      log("new account created with id " + result[0].id);
    } else {
      log("failed to create account " + result[0]);
    }
  }
 
  function failed(error) {
    log("An error has occurred " + error);
  }

```

`create` Other Objects Example:

```javascript
  var campaign = new sforce.SObject("Campaign");
  campaign.Name = "new campaign";
  campaign.ActualCost = 12938.23;
  campaign.EndDate = new Date();
  campaign.IsActive = true;
 
  sforce.connection.create([campaign ],
    {onSuccess : success, onFailure : log});
 
  function success(result) {
    if (result[0].getBoolean("success")) {
      log("new campaign created with id " + result[0].id);
    } else {
      log("failed to create campaign " + result[0]);
    }
  }

```

`retrieve` Account Example:

```javascript

var account = new sforce.SObject("Account");
  account.Name = "retrieve update test";
  account.Phone = "2837484894";
  var result = sforce.connection.create([account]);
  if (result[0].getBoolean("success") == false) throw "create failed";
  log("account created " + result[0]);

  var callback = {
    onSuccess: function(result) {
      if (result[0] == null) throw "retrive failed";
      log("account retrieved: " + result[0]);
    },
    onFailure: function(error) {
      log("failed due to " + error);
    }
  };

  result = sforce.connection.retrieve("Name,Phone", "Account",
     [result[0].id], callback);


```

