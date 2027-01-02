---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43aba8914dedb241a8f8d6626f159241053875c3e25b80248941c4ac63eb7354
title: refreshPage() for Salesforce Classic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-cti/guides/sforce-api-cti-refreshpage.md
canonical_url: https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-refreshpage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebda3aa1631135499743b5a1b6af8e716cc01ec95b938a0c9a003ce380044e9f
products:
  - Service Cloud
---

# refreshPage() for Salesforce Classic

## Usage

Returns `true` if page refresh is invoked, `false` otherwise. When this method is called within the Salesforce console, it refreshes the current active tab. This method is only available in API version 28.0 or later.

## Syntax

```javascript
sforce.interaction.refreshPage(callback:function);
```

## Arguments

|Name|Type|Description|
|------|------|-------------|
|`callback`|function|JavaScript method executed when the API method call is completed.|


## Sample Code–JavaScript


```javascript
<html>
<head>
   <script type="text/javascript" src="http://domain:port/support/api/28.0/interaction.js"></script>
   <script type="text/javascript">
       var callback = function (response) {
           if (response.result) {
                  alert('Page refresh has been invoked.');
            } else {
                   alert('Page refresh has not been invoked.');
           }
        };
       function refreshPage() {
                sforce.interaction.refreshPage(callback);
        }
</script>
</head>
<body>
       <button onclick="refreshPage();">refreshPage</button>
</body>
</html>
```

## Response

|Name|Type|Description|
|------|------|-------------|
|`result`|boolean|Returns `true` if page refresh has been invoked, `false` otherwise.|
|`error`|string|If the API call was successful, this variable is undefined. If the API call failed, this variable returns an error message.|


