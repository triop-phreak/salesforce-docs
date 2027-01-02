---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b79c98634d353292eacb38888f178c4965edf4c681599512454ab8dbfcf1fde3
title: Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/reference/context-object.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/context-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3274be1b2100dafa24d58918d4b337a95ed215bbc20767632641c57d8f3647df
products:
  - Salesforce Platform
---

# Context

When you add your canvas app as a connected app in Salesforce, you can retrieve information about the current environment by using the Context object. The Context object provides information to your app about how and by whom it’s being consumed. You can use this information to make subsequent calls for information and code your app so that it appears completely integrated with the Salesforce user interface. This object is returned in JSON format and contains the following objects:

-   [Application](https://developer.salesforce.com/docs/platform/canvas-framework/guide/application-object.md)—Information about the canvas app, such as version, access method, URL, and so on.
-   [Environment](https://developer.salesforce.com/docs/platform/canvas-framework/guide/environment-object.md)—Information about the environment, such as location, UI theme, and so on.
-   [Links](https://developer.salesforce.com/docs/platform/canvas-framework/guide/links-object.md)—Links, such as the metadata URL, user URL, Chatter groups URL, and so on. You can use these links to make calls into Salesforce from your app.
-   [Organization](https://developer.salesforce.com/docs/platform/canvas-framework/guide/organization-object.md)—Information about the organization, such as name, ID, currency code, and so on.
-   [User](https://developer.salesforce.com/docs/platform/canvas-framework/guide/user-object.md)—Information about the currently logged-in user, such as locale, name, user ID, email, and so on.

The following code is an example of the Context object. The Context object is returned in the CanvasRequest object when you authenticate using signed request. You can also explicitly make a call to get this object.

```nolang
"context":{ 
    "application": 
    {
        "applicationId":"06Px000000003ed", 
        "authType":"SIGNED_REQUEST", 
        "canvasUrl":"http://MyDomainName.my.salesforce.com:8080
            /canvas_app_path/canvas_app.jsp", 
        "developerName":"my_java_app",
        "isInstalledPersonalApp": false,
        "name":"My Java App", 
        "namespace":"org_namespace", 
        "options":[],
        "referenceId":"09HD00000000AUM", 
        "samlInitiationMethod": "None",
        "version":"1.0.0"
    },
    "user":
    {
        "accessibilityModeEnabled":false, 
        "currencyISOCode":"USD", 
        "email":"admin@6457617734813492.com", 
        "firstName":"Sean", 
        "fullName":"Sean Forbes", 
        "isDefaultNetwork":false, 
        "language":"en_US", 
        "lastName":"Forbes", 
        "locale":"en_US", 
        "networkId":"0DBxx000000001r", 
        "profileId":"00ex0000000jzpt", 
        "profilePhotoUrl":"/profilephoto/005/F", 
        "profileThumbnailUrl":"/profilephoto/005/T", 
        "roleId":null, 
        "siteUrl":"https://MyDomainName.my.site.com/", 
        "siteUrlPrefix":"/mySite",
        "timeZone":"America/Los_Angeles", 
        "userId":"005x0000001SyyEAAS", 
        "userName":"admin@6457617734813492.com", 
        "userType":"STANDARD"
    }, 
    "environment":
    {
        "parameters":{}, 
        "dimensions":
        {
            "clientHeight": "50px", 
            "clientWidth": "70px", 
            "height":"900px",
            "width":"800px",
            "maxHeight":"2000px",
            "maxWidth":"1000px"

        },
        "record": 
        {
            "attributes": 
            {
                "type":"Account",
                "url":"/services/data/v68.0/sobjects/Account/001xx000003DGWiAAO"
            },
            "Id":"001xx000003DGWiAAO",
            "Phone":"(555) 555-5555",
            "Fax":"(555) 555-5555",
            "BillingCity":"Seattle"
        },
        "displayLocation":"Chatter",
        "locationUrl":"http://MyDomainName.my.salesforce.com:8080/canvas_app_path",
        "subLocation":null,
        "uiTheme":"Theme3",
        "version":
        {
            "api":"68.0",
            "season":"SUMMER"
         }
     },
    "organization":
    {
        "currencyIsoCode":"USD", 
        "multicurrencyEnabled":true, 
        "name":"Edge Communications", 
        "namespacePrefix":"org_namespace", 
        "organizationId":"00Dx00000001hxyEAA"
    }, 
    "links":
    {
        "chatterFeedItemsUrl":"/services/data/v68.0/chatter/feed-items", 
        "chatterFeedsUrl":"/services/data/v68.0/chatter/feeds", 
        "chatterGroupsUrl":"/services/data/v68.0/chatter/groups", 
        "chatterUsersUrl":"/services/data/v68.0/chatter/users", 
        "enterpriseUrl":"/services/Soap/c/68.0/00Dx00000001hxy", 
        "loginUrl":"http://MyDomainName.my.salesforce.com",
        "metadataUrl":"/services/Soap/m/68.0/00Dx00000001hxy", 
        "partnerUrl":"/services/Soap/u/68.0/00Dx00000001hxy", 
        "queryUrl":"/services/data/v68.0/query/", 
        "restUrl":"/services/data/v68.0/", 
        "recentItemsUrl":"/services/data/v68.0/recent/", 
        "searchUrl":"/services/data/v68.0/search/", 
        "sobjectUrl":"/services/data/v68.0/sobjects/", 
        "userUrl":"/005x0000001SyyEAAS" 
    }
}
```

You can request Salesforce exclude portions of the context data that you don’t need. To control the amount of data that’s excluded, you must implement your own Canvas.CanvasLifecycleHandler in Apex and provide a list of excluded context sections in your implementation of `excludeContextTypes()`.

-   **[Application](https://developer.salesforce.com/docs/platform/canvas-framework/guide/application-object.md)**  

-   **[Environment](https://developer.salesforce.com/docs/platform/canvas-framework/guide/environment-object.md)**  

-   **[Links](https://developer.salesforce.com/docs/platform/canvas-framework/guide/links-object.md)**  

-   **[Organization](https://developer.salesforce.com/docs/platform/canvas-framework/guide/organization-object.md)**  

-   **[User](https://developer.salesforce.com/docs/platform/canvas-framework/guide/user-object.md)**  


**See Also**  


-   [Client](https://developer.salesforce.com/docs/platform/canvas-framework/guide/client-object.md)
-   [Getting Context in Your Canvas App](https://developer.salesforce.com/docs/platform/canvas-framework/using/canvas-app-getting-context-code-example.md)
-   [Filtering CanvasRequest Context Data](https://developer.salesforce.com/docs/platform/canvas-framework/using/lifecycle/canvas-filtering-context-data.md)

