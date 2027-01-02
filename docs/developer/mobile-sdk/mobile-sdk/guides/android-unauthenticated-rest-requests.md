---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e096b33778d215f7740266f8a3862d6125db6bfafdb5048d687968a991fc16c
title: Unauthenticated REST Requests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-unauthenticated-rest-requests.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-unauthenticated-rest-requests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0dcfd85a4fd9fcdb0f7735089ac345b1af83d5d82e7335b5f92a2740968177d
products:
  - Mobile App
---
# Unauthenticated REST Requests

In certain cases, some applications must make REST calls before the user becomes authenticated. In other cases, the application must access services outside of Salesforce that don’t require Salesforce authentication. To implement such requirements, use a special `RestClient` instance that doesn’t require an authentication token.

To obtain an unauthenticated `RestClient` on Android, use one of the following `ClientManager` factory methods:



```java
/**
* Method to create an unauthenticated RestClient asynchronously
* @param activityContext
* @param restClientCallback
*/
public void getUnauthenticatedRestClient(Activity activityContext, RestClientCallback restClientCallback);
```



```java
/**
* Method to create an unauthenticated RestClient.
* @return
*/
public RestClient peekUnauthenticatedRestClient();
```

**note:** A REST request sent through either of these `RestClient` objects requires a full path URL. Mobile SDK doesn’t prepend an instance URL to unauthenticated endpoints.

## Example

- Kotlin

  - :
    ```java
val unauthenticatedRestClient = clientManager.peekUnauthenticatedRestClient()
val request = RestRequest(RestMethod.GET,
    "https://api.spotify.com/v1/search?q=James%20Brown&type=artist", null)
val response = unauthenticatedRestClient.sendSync(request)
```


- Java

  - :
    ```java
RestClient unauthenticatedRestClient = clientManager.peekUnauthenticatedRestClient();
RestRequest request = new RestRequest(RestMethod.GET,
    "https://api.spotify.com/v1/search?q=James%20Brown&type=artist", null);
RestResponse response = unauthenticatedRestClient.sendSync(request);
```

