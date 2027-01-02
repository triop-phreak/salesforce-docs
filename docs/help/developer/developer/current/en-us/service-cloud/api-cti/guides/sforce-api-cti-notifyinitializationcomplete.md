---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de266d7d35dc67026935bf37dd1fd71acf30ccc5549c3fb7b25301fba5fdde20
title: notifyInitializationComplete() for Salesforce Classic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-cti/guides/sforce-api-cti-notifyinitializationcomplete.md
canonical_url: https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-notifyinitializationcomplete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfe3df2556a837dd2548f38ce23d779d11718920611cb1fc40479764e49dd124
products:
  - Service Cloud
---

# notifyInitializationComplete() for Salesforce Classic

## Usage

Notifies Salesforce that the softphone initialization is complete and that Salesforce should not switch to a standby URL. While the softphone initializes, a loading icon displays in the SoftPhone area. To use a standby URL, you must specify it in the call center’s definition file. For more information, see [Optional Call Center Elements and Attributes](https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-call-def-file-optional.md).

## Syntax

```javascript
sforce.interaction.cti.notifyInitializationComplete()
```

## Arguments

None.

## Sample Code


```javascript
<html>
<head>
<script src="http://domain:port/support/api/29.0/interaction.js"></script>
<script type="text/javascript">
        // Invokes API method
sforce.interaction.cti.notifyInitializationComplete();
</script>
</head>
<body>
The interaction framework has been notified that the CTI initialization is complete.
</body>
</html>
```

## Response

None.

