---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69b359820e987f23f3ad72d2cb9904b7161384abd187d557e7d3536e20e52351
title: PageReference Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/pagereference/apex-system-pagereference-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 301452b09814c7305218eb36e30d3b9a38350421636a1fb21f6711cb4d7474eb
products:
  - Salesforce Platform
---

# PageReference Methods

The following are methods for `PageReference`. All are instance methods.

-   **[forResource(resourceName, path)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference-forresource.md)**  


    Create a PageReference for nested content inside a zip static resource, by name and path.

-   **[forResource(resourceName)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference-forresource-2.md)**  


    Create a PageReference for a static resource, by name.

-   **[getAnchor()](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference-getanchor.md)**  


    Returns the name of the anchor referenced in the page’s URL. That is, the part of the URL after the hashtag (\#).

-   **[getContent()](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference-getcontent.md)**  


    Returns the output of the page, as displayed to a user in a web browser.

-   **[getContentAsPDF()](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference-getcontentaspdf.md)**  


    Returns the page in PDF, regardless of the `<apex:page>` component’s `renderAs` attribute.

-   **[getCookies()](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference-getcookies.md)**  


    Returns a map of cookie names and cookie objects, where the key is a String of the cookie name and the the value contains the cookie object with that name.

-   **[getHeaders()](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference-getheaders.md)**  


    Returns a map of the request headers, where the key string contains the name of the header, and the value string contains the value of the header.

-   **[getParameters()](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference-getparameters.md)**  


    Returns a map of the query string parameters for the PageReference; both POST and GET parameters are included. The key string contains the name of the parameter, while the value string contains the value of the parameter.

-   **[getRedirect()](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference-getredirect.md)**  


    Returns the current value of the PageReference object's `redirect` attribute.

-   **[getRedirectCode()](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference-getredirectcode.md)**  


    Returns the HTTP redirect code used when [getRedirect()](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-getredirect.md) is set to `true` for the PageReference object.

-   **[getUrl()](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference-geturl.md)**  


    Returns the relative URL associated with the PageReference when it was originally defined, including any query string parameters and anchors.

-   **[setAnchor(anchor)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference-setanchor.md)**  


    Sets the URL’s anchor reference to the specified string.

-   **[setCookies(cookies)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference-setcookies.md)**  


    Creates a list of cookie objects. Used in conjunction with the `Cookie` class.

-   **[setRedirect(redirect)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference-setredirect.md)**  


    Sets the value of the PageReference object's `redirect` attribute. If set to `true`, a redirect is performed through a client side redirect.

-   **[setRedirectCode(redirectCode)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference-setredirectcode.md)**  


    Sets the HTTP redirect code to use for the PageReference object when [setRedirect(redirect)](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-setredirect.md) is set to `true`.


