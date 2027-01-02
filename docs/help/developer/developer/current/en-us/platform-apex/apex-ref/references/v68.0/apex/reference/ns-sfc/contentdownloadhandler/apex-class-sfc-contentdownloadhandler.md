---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73eedc2176d3af6ceae5b15d650063ba0ae589dd76779c159279ae1093cfcb4e
title: ContentDownloadHandler Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-sfc/contentdownloadhandler/apex-class-sfc-contentdownloadhandler.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-sfc-contentdownloadhandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f0288e70f318eb63e4ad915e2cbb8de237c877458acc2ad2c7dd7709502d30b
products:
  - Salesforce Platform
---

# ContentDownloadHandler Class

Use ContentDownloadHandler to define a custom download handler that controls how content is downloaded.

## Namespace

[Sfc](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-sfc.md#sfc-namespace)

-   **[ContentDownloadHandler Properties](#contentdownloadhandler-properties)**  


## ContentDownloadHandler Properties

The following are properties for `ContentDownloadHandler`.

-   **[downloadErrorMessage](#downloaderrormessage)**  


    A customized error message explaining why the download isn’t allowed.

-   **[isDownloadAllowed](#isdownloadallowed)**  


    Indicates whether or not download is allowed.

-   **[redirectUrl](#redirecturl)**  


    The URL the user is redirected to when the download action isn't available, for applying Information Rights Management (IRM) control, virus scanning, or other behavior.


### downloadErrorMessage

A customized error message explaining why the download isn’t allowed.

#### Signature

`public String downloadErrorMessage {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

This message is used if a `redirectUrl` is not provided. If the download is not allowed, Salesforce will throw a `ContentCustomizedDownloadException` exception that contains the `downloadErrorMessage`.

### isDownloadAllowed

Indicates whether or not download is allowed.

#### Signature

`public Boolean isDownloadAllowed {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### redirectUrl

The URL the user is redirected to when the download action isn't available, for applying Information Rights Management (IRM) control, virus scanning, or other behavior.

#### Signature

`public String redirectUrl {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

The URL must be a valid relative URL. For example, the redirect can be a custom Visualforce page such as “/apex/IRMControl”. URLs with no path, such as “www.domain.com”, results in an `InvalidParameterValueException`.

