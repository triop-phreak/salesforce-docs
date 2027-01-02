---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67439c3112b12121c4f772c8a9efd28c4aba15a0fdceb77a2a9afd89fb45b92b
title: Timeout Parameter for Asynchronous Calls
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-timeout.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-timeout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 985e759e768df035d07deecc91e5853257245bec2d2232cbf5bef9f3ecdb0406
products:
  - Salesforce Platform
---

# Timeout Parameter for Asynchronous Calls

If an asynchronous call does not complete in an appropriate amount of time, you can end the call. To do this, specify the `timeout` parameter in the callback section of any asynchronous call.

```javascript
var account = new sforce.SObject("Account");
account.Name = "my new account";

sforce.connection.create([account], {onSuccess: print, onFailure: printerr, timeout: 100});
```

Values for this parameter are in milliseconds, and valid values are integers beginning with `1`.

If the call is successful within the time specified by the callout, no additional actions are taken. If the call is not successful, the `onFailure` action is performed.

**note:** Use this parameter with caution. Because the `timeout` is performed on the client side, it is possible that the call may complete on the server but the `timeout` is still triggered. For example, you might issue a create call to create 100 new accounts, and any number of them, 1 or 100, might be created just before the `timeout` is triggered; your `onFailure` action would still occur, but the accounts would have been created.

