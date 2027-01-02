---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38a73b6952e8bbd9710a5ef7103df917e3c42e9008cd0fbaab9752df7e48fa93
title: ContentDownloadHandlerFactory Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-sfc/contentdownloadhandlerfactory/apex-interface-sfc-contentdownloadhandlerfactory.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-sfc-contentdownloadhandlerfactory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38737fdad920ae938dbb2147873e6db7d3eae6695fab65b56b9d6cb105a3e44e
products:
  - Salesforce Platform
---

# ContentDownloadHandlerFactory Interface

Use this interface to provide a class factory that Salesforce can call to create instances of your custom ContentDownloadHandler.

## Namespace

[Sfc](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-sfc.md#sfc-namespace)

## Usage

ContentDownloadHandler getContentDownloadHandler(List\<ID> ids, ContentDownloadContext context);

-   **[ContentDownloadHandlerFactory Methods](#contentdownloadhandlerfactory-methods)**  

-   **[ContentDownloadHandlerFactory Example Implementation](#contentdownloadhandlerfactory-example-implementation)**  


## ContentDownloadHandlerFactory Methods

The following are methods for `ContentDownloadHandlerFactory`.

-   **[getContentDownloadHandler(var1, var2)](#getcontentdownloadhandlervar1-var2)**  


    Returns a ContentDownloadHandler for a given list of content IDs and a download context.


### getContentDownloadHandler(var1, var2)

Returns a ContentDownloadHandler for a given list of content IDs and a download context.

#### Signature

`public Sfc.ContentDownloadHandler getContentDownloadHandler(List<Id> var1, Sfc.ContentDownloadContext var2)`



#### Parameters

-   **_var1_**:

    Type: List\<Id\>

-   **_var2_**:

    Type: [Sfc.ContentDownloadContext](https://developer.salesforce.com/docs/platform/apex-ref/references/contentdownloadcontext/apex-enum-sfc-contentdownloadcontext.md#contentdownloadcontext-enum)


#### Return Value

Type: [Sfc.ContentDownloadHandler](https://developer.salesforce.com/docs/platform/apex-ref/references/contentdownloadhandler/apex-class-sfc-contentdownloadhandler.md#contentdownloadhandler-class)

## ContentDownloadHandlerFactory Example Implementation

This example creates a class that implements the `Sfc.ContentDownloadHandlerFactory` interface and returns a download handler that blocks downloading content to mobile devices.


```apex
// Allow customization of the content Download experience
public with sharing class ContentDownloadHandlerFactoryImpl implements Sfc.ContentDownloadHandlerFactory {

  public Sfc.ContentDownloadHandler getContentDownloadHandler(List<ID> ids, Sfc.ContentDownloadContext context) {
    Sfc.ContentDownloadHandler contentDownloadHandler = new Sfc.ContentDownloadHandler();

    if(context == Sfc.ContentDownloadContext.MOBILE) {
      contentDownloadHandler.isDownloadAllowed = false;
      contentDownloadHandler.downloadErrorMessage = 'Downloading a file from a mobile device is not allowed.';
      return contentDownloadHandler;
    }
    contentDownloadHandler.isDownloadAllowed = true;
    return contentDownloadHandler;
  }
}
```

