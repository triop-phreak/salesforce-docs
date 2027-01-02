---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67e54972ac2000bccdb3cd681c1d2d0d27d1d03589b0f16b1cf19b83bb963454
title: searchAndGetScreenPopUrl() for Salesforce Classic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-cti/guides/sforce-api-cti-searchandgetscreenpopurl.md
canonical_url: https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-searchandgetscreenpopurl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 690d95b93cbe515197969cad40ac5f65c7130917fb118c588f55cf4bb856bcfd
products:
  - Service Cloud
---

# searchAndGetScreenPopUrl() for Salesforce Classic

## Usage

Searches objects specified in the softphone layout for a given string. Returns search results and the relative URL to be screen popped. Note that this method does not perform an actual screen pop. This method respects screen pop settings defined in the softphone layout. This method is only available in API version 28.0 or later.

**tip:** This method is not available in the Open CTI API for Lightning Experience. To accomplish the same functionality in Lightning, use the `deferred` parameter available in the [searchAndScreenPop() for Lightning Experience](https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-searchandscreenpop-lex.md) method.

## Syntax

```javascript
sforce.interaction.searchAndGetScreenPopUrl(searchParams:string, queryParams:string, callType:string, callback:function)
```

## Arguments

|Name|Type|Description|
|------|------|-------------|
|`searchParams`|string|String to search.|
|`queryParams`|string|Specifies the query parameters to pass to the URL.|
|`callType`|string|Specifies the type of call—inbound, outbound, internal, or null. Per the settings in the softphone layout, the call type determines which objects to search for any matches. If `callType` is null, searches are inbound by default. If `callType` is internal or outbound, no screen pops occur.|
|`callback`|function|JavaScript method executed when the API method call is completed.|


## Sample Code–JavaScript


```javascript
<html>
<head>
   <script type="text/javascript" src="http://domain:port/support/api/33.0/interaction.js"></script>
   <script type="text/javascript">
       var callback = function (response) {
           if (response.result) {
              alert(response.result);
           } else {
              alert(response.error);
           }
        };
       function searchAndGetScreenPopUrl() {
                //Invokes API method
                sforce.interaction.searchAndGetScreenPopUrl('Acme', 'Key1=value1&Key2=value2', 'inbound', callback);
        }
</script>
</head>
<body>
       <button onclick="searchAndGetScreenPopUrl();">searchAndGetScreenPopUrl</button>
</body>
</html>
```

## Response

|Name|Type|Description|
|------|------|-------------|
|`result`|string|Returns a list of objects that match the search results and the URL to the screen pop (`screenPopUrl`). The search is performed on the objects specified in the softphone layout. For each object found, the object ID, field names, field values, and for API version 33.0 or later, object tab name are returned as a JSON string. For API version 31.0 and later, invoking this method on a PersonAccount object returns additional `contactId` and `personAccount` fields.|
|`error`|string|If the API call was successful, this variable is undefined. If the API call failed, this variable returns an error message.|


Example `result` when searching for "Acme" (one Account and three Opportunity objects found):

```javascript
{"006x0000001ZcyG":{"Name":"Acme - 600 Widgets","object":"Opportunity","displayName":"Opportunity"},
"001x0000003DGQR":{"Name":"Acme","Type":"Analyst","object":"Account",
"displayName":"Company"},
"006x0000001ZcyH":{"Name":"Acme - 200 Widgets","object":"Opportunity","displayName":"Opportunity"},
"006x0000001ZcyF":{"Name":"Acme - 1,200 Widgets","object":"Opportunity","displayName":"Opportunity"},
screenPopUrl:"/search/SearchResults?searchType=2&str=Acme"}

```

Example `result` for a PersonAccount object (API version 31.0 and later):

```javascript
{"001D000000Jn5C5":{"Name":"PersonAccount","contactId":"003D000000QQCEu",
"Type":"Analyst","object":"Account","displayName":"Account","personAccount":true},
"screenPopUrl":"/001D000000Jn5C5"}
```

