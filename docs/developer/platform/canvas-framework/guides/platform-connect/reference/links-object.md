---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 869dc7ad2d205549c05e40ee672797d2cec68a06cffda6839b7ba7d595a393db
title: Links
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/reference/links-object.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/links-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e14f710d1258963e416951814e57125ee15862439904cdbc34fd45c205b340bc
products:
  - Salesforce Platform
---

# Links

The Links object is a JSON-formatted object containing URLs that can be helpful when integrating your canvas app. For example, use the `enterpriseUrl` to make calls into Salesforce using the enterprise WSDL.

**note:** The links that are listed here are the most commonly used links. They can be helpful when you’re building the REST endpoints for your canvas app. For a complete list of links and related functionality, see the [Lightning Platform REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_what_is_rest_api.htm) and the [Connect REST API Developer Guide](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_what_is_chatter_connect.html).

|Field|Description|
|-----|-----------|
|`chatterFeedItemsUrl`|URL to return Chatter feed items for the context organization. This link will still work for integrations created prior to API version 68.0, because the link only points to functionality within API versions 31.0 and earlier.|
|`chatterFeedsUrl`|URL to return Chatter feeds for the context organization. This link will still work for integrations created prior to API version 68.0, because the link only points to functionality within API versions 31.0 and earlier.|
|`chatterGroupsUrl`|URL to return Chatter groups for the context organization.|
|`chatterUsersUrl`|URL that returns Chatter users for the context organization.|
|`enterpriseUrl`|URL to make API calls back to Salesforce using the enterprise WSDL.|
|`loginUrl`|URL of the login server for the instance the context user is logged into. Used internally.|
|`metadataUrl`|URL to make calls to the Metadata API.|
|`partnerUrl`|URL to make API calls back to Salesforce using the partner WSDL.|
|`queryUrl`|URL to issue a SOQL query.|
|`recentItemsUrl`|URL to access recent items.|
|`restUrl`|URL to return a list of REST API resources.|
|`searchUrl`|URL to issue a SOSL search.|
|`sobjectUrl`|URL that retrieves metadata or data from Salesforce objects.|
|`userUrl`|URL for the context user.|

The following code snippet shows an example of the Links object.

```nolang
"links":
{
    "chatterFeedItemsUrl":"/services/data/v31.0/chatter/feed-items", 
    "chatterFeedsUrl":"/services/data/v31.0/chatter/feeds", 
    "chatterGroupsUrl":"/services/data/v68.0/chatter/groups", 
    "chatterUsersUrl":"/services/data/v68.0/chatter/users", 
    "enterpriseUrl":"/services/Soap/c/68.0/00Dx00000001hxy", 
    "loginUrl":"https://login.salesforce.com",
    "metadataUrl":"/services/Soap/m/68.0/00Dx00000001hxy", 
    "partnerUrl":"/services/Soap/u/68.0/00Dx00000001hxy", 
    "queryUrl":"/services/data/v68.0/query/", 
    "recentItemsUrl":"/services/data/v68.0/recent/", 
    "restUrl":"/services/data/v68.0/", 
    "searchUrl":"/services/data/v68.0/search/", 
    "sobjectUrl":"/services/data/v68.0/sobjects/", 
    "userUrl":"/005x0000001SyyEAAS" 
}

```

## Available Links and OAuth Scopes

Links that the canvas app can use depend on what OAuth scopes are selected when you create the connected app.

|Scope|Description|
|-----|-----------|
|Access your basic information|<ul><li>`userUrl`</li><li>`loginUrl`</li></ul>|
|Access and manage your data|<ul><li>`enterpriseUrl`</li><li>`metadataUrl`</li><li>`partnerUrl`</li><li>`queryUrl`</li><li>`recentItemsUrl`</li><li>`restUrl`</li><li>`searchUrl`</li><li>`sobjectUrl`</li></ul>|
|Access and manage your Chatter data|<ul><li>`chatterFeedItemsUrl`</li><li>`chatterFeedsUrl`</li><li>`chatterGroupsUrl`</li><li>`chatterUsersUrl`</li></ul>|
|Full access|All links|

**See Also**  


-   [Context](https://developer.salesforce.com/docs/platform/canvas-framework/guide/context-object.md)

