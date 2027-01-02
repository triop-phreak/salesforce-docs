---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5ee39a46037f567169bcf8402ef48a600c3580b751f057b26a0f9279d84caba
title: FileRequests Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-rest-apis-filerequests.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-rest-apis-filerequests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f20e7ca7233bda4b5f1b589e9a26dcc9193163d07adc23bd3ef5beb95a65b89
products:
  - Mobile App
---
# FileRequests Class

The `FileRequests` class provides methods that create file operation requests. Each method returns a new `RestRequest` object. Applications send this object to the Salesforce service to process the request. For example, the following code snippet calls the `ownedFilesList()` method to retrieve a `RestRequest` object. It then sends the `RestRequest` object to the server using `RestClient.sendAsync()`:

- Kotlin

  - :
    ```java
val ownedFilesRequest = FileRequests.ownedFilesList(null, null)
val client = this.client
client?.sendAsync(ownedFilesRequest, object : AsyncRequestCallback {
// Do something with the response
})
```


- Java

  - :
    ```nolang
RestRequest ownedFilesRequest = FileRequests.ownedFilesList(null, null);
RestClient client = this.client;
client.sendAsync(ownedFilesRequest, new AsyncRequestCallback() {
// Do something with the response
});
```


**note:** This example passes null to the first parameter (`userId`). This value tells the `ownedFilesList()` method to use the ID of the context, or logged in, user. The second null, for the `pageNum` parameter, tells the method to fetch the first page of results.

See [Files and Networking](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/files-intro.md) for a full description of `FileRequests` methods.

## Methods

For a full reference of `FileRequests` methods, see [Package com.salesforce.androidsdk.rest.files](https://forcedotcom.github.io/SalesforceMobileSDK-Android/com/salesforce/androidsdk/rest/files/package-summary.html). For a full description of the REST request and response bodies, go to **Connect REST API Developer Guide** | **Resources** | **Files Resources** at [http://www.salesforce.com/us/developer/docs/chatterapi](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_files.htm).
