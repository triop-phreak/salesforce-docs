---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ca7d7610a63a5b05285aedd67b93e390066df66cbcd2c38cf340032012408a7
title: Cookie Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/cookie/apex-classes-sites-cookie.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-sites-cookie.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 191ce07dec5afcfffecbafad73650ed39bc5651bb4a5741e40d0a940a70dbbe6
products:
  - Salesforce Platform
---

# Cookie Class

The `Cookie` class lets you access cookies for your Salesforce site using Apex.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Use the `setCookies` method of the [PageReference Class](https://developer.salesforce.com/docs/platform/apex-ref/references/pagereference/apex-system-pagereference.md) to attach cookies to a page.

**important:** -   Cookie names and values set in Apex are URL encoded, that is, characters such as @ are replaced with a percent sign and their hexadecimal representation.
-   The `setCookies` method adds the prefix “`apex__`” to the cookie names.
-   Setting a cookie's value to `null` sends a cookie with an empty string value instead of setting an expired attribute.
-   After you create a cookie, the properties of the cookie can't be changed.
-   Be careful when storing sensitive information in cookies. Pages are cached regardless of a cookie value. If you use a cookie value to generate dynamic content, you should disable page caching. For more information, see [Configure Site Caching](https://help.salesforce.com/articleView?id=sf.sites_caching.htm) in Salesforce Help.

Consider the following limitations when using the `Cookie` class:

-   The `Cookie` class can only be accessed using Apex that is saved using the Salesforce API version 19 and above.
-   The maximum number of cookies that can be set per Salesforce Sites domain depends on your browser. Newer browsers have higher limits than older ones.
-   Cookies must be less than 4K, including name and attributes.
-   The maximum header size of a Visualforce page, including cookies, is 8,192 bytes.

For more information on sites, see “Salesforce Sites” in the Salesforce online help.

## Example

The following example creates a class, `CookieController`, which is used with a Visualforce page (see markup below) to update a counter each time a user displays a page. The number of times a user goes to the page is stored in a cookie.


```apex
// A Visualforce controller class that creates a cookie
// used to keep track of how often a user displays a page
public with sharing class CookieController {

    public CookieController() {
        Cookie counter = ApexPages.currentPage().getCookies().get('counter');
    
        // If this is the first time the user is accessing the page, 
        // create a new cookie with name 'counter', an initial value of '1', 
        // path 'null', maxAge '-1', and isSecure 'true'. 
        if (counter == null) {
            counter = new Cookie('counter','1',null,-1,true);
        } else {
        // If this isn't the first time the user is accessing the page
        // create a new cookie, incrementing the value of the original count by 1
            Integer count = Integer.valueOf(counter.getValue());
            counter = new Cookie('counter', String.valueOf(count+1),null,-1,true);
        }
    
        // Set the new cookie for the page
        ApexPages.currentPage().setCookies(new Cookie[]{counter});
    }

    // This method is used by the Visualforce action {!count} to display the current 
    // value of the number of times a user had displayed a page. 
    // This value is stored in the cookie.
    public String getCount() {
        Cookie counter = ApexPages.currentPage().getCookies().get('counter');
        if(counter == null) {
            return '0';
        }
        return counter.getValue();
    }
}
```


```apex
// Test class for the Visualforce controller
@IsTest
private with sharing class CookieControllerTest {
    // Test method for verifying the positive test case
    @IsTest
    static void testCounter() {
        //first page view
        CookieController controller = new CookieController();
        Assert.areEqual('1', controller.getCount());

        //second page view       
        controller = new CookieController();
        Assert.areEqual('2', controller.getCount());
    }
}
```

The following is the Visualforce page that uses the `CookieController` Apex controller above. The action `{!count}` calls the `getCount` method in the controller above.


```visualforce
<apex:page controller="CookieController">
You have seen this page {!count} times
</apex:page>
```

-   **[Cookie Constructors](#cookie-constructors)**  

-   **[Cookie Methods](#cookie-methods)**  


## Cookie Constructors

The following are constructors for `Cookie`.

-   **[Cookie(name, value, path, maxAge, isSecure)](#cookiename-value-path-maxage-issecure)**  


    Creates a new instance of the `Cookie` class using the specified name, value, path, age, and the secure setting.

-   **[Cookie(name, value, path, maxAge, isSecure, SameSite)](#cookiename-value-path-maxage-issecure-samesite)**  


    Creates a new instance of the `Cookie` class using the specified name, value, path, and age, and settings for security and cross-domain behavior.

-   **[Cookie(name, value, path, maxAge, isSecure, SameSite, isHttpOnly)](#cookiename-value-path-maxage-issecure-samesite-ishttponly)**  


    Creates a new instance of the `Cookie` class using the specified name, value, path, age, and settings for security, cross-domain behavior, and JavaScript access.


### Cookie(name, value, path, maxAge, isSecure)

Creates a new instance of the `Cookie` class using the specified name, value, path, age, and the secure setting.

#### Signature

`public Cookie(String name, String value, String path, Integer maxAge, Boolean isSecure)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The cookie name. It can’t be `null`.

-   **_value_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The cookie data, such as session ID.

-   **_path_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The path from where you can retrieve the cookie.

-   **_maxAge_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

    A number representing how long a cookie is valid for in seconds. If set to less than zero, a session cookie is issued. If set to zero, the cookie is deleted.

-   **_isSecure_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    A value indicating whether the cookie can only be accessed through HTTPS (`true`) or not (`false`).


### Cookie(name, value, path, maxAge, isSecure, SameSite)

Creates a new instance of the `Cookie` class using the specified name, value, path, and age, and settings for security and cross-domain behavior.

**note:** Google Chrome 80 introduces a new default cookie attribute setting of `SameSite`, which is set to `Lax`. Previously, the `SameSite` cookie attribute defaulted to the value of `None`. When `SameSite` is set to `None`, cookies must be tagged with the `isSecure` attribute indicating that they require an encrypted HTTPS connection.

#### Signature

`public Cookie(String name, String value, String path, Integer maxAge, Boolean isSecure, String SameSite)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The cookie name. It can’t be `null`.

-   **_value_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The cookie data, such as session ID.

-   **_path_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The path from where you can retrieve the cookie.

-   **_maxAge_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

    A number representing how long a cookie is valid for in seconds. If set to less than zero, a session cookie is issued. If set to zero, the cookie is deleted.

-   **_isSecure_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    A value indicating whether the cookie can only be accessed through HTTPS (`true`) or not (`false`).

-   **_SameSite_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The `SameSite` attribute on a cookie controls its cross-domain behavior. The valid values are `None`, `Lax`, and `Strict`. After the Chrome 80 release, a cookie with a `SameSite` value of `None` must also be marked secure by setting a value of `None; Secure`.


**See Also**  


-   [Salesforce Spring ’20 Release Notes: Prepare for Google Chrome’s Changes in SameSite Cookie Behavior That Can Break Salesforce Integrations](http://releasenotes.docs.salesforce.com/en-us/spring20/release-notes/rn_general_chrome_samesite.htm)
-   [Chrome Platform Status: Reject insecure SameSite=None cookies](https://www.chromestatus.com/feature/5633521622188032)

### Cookie(name, value, path, maxAge, isSecure, SameSite, isHttpOnly)

Creates a new instance of the `Cookie` class using the specified name, value, path, age, and settings for security, cross-domain behavior, and JavaScript access.

#### Signature

`public Cookie(String name, String value, String path, Integer maxAge, Boolean isSecure, String SameSite, Boolean isHttpOnly)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The cookie name. It can’t be `null`.

-   **_value_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The cookie data, such as session ID.

-   **_path_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The path from where you can retrieve the cookie.

-   **_maxAge_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

    A number representing how long a cookie is valid for in seconds. If set to less than zero, a session cookie is issued. If set to zero, the cookie is deleted.

-   **_isSecure_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    A value indicating whether the cookie can only be accessed through HTTPS (`true`) or not (`false`).

-   **_SameSite_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The `SameSite` attribute on a cookie controls its cross-domain behavior. The valid values are `None`, `Lax`, and `Strict`. After the Chrome 80 release, a cookie with a `SameSite` value of `None` must also be marked secure by setting a value of `None; Secure`.

-   **_isHttpOnly_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    A value indicating whether the [HttpOnly](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie#httponly) attribute for the cookie is set (`true`) or not (`false`). If `true`, client-side JavaScript can’t access the cookie.


**See Also**  


-   [MDN Web Docs: Set-Cookie HTTP Response Header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie#httponly)

## Cookie Methods

The following are methods for `Cookie`. All are instance methods.

-   **[getDomain()](#getdomain)**  


    Returns the name of the server making the request.

-   **[getMaxAge()](#getmaxage)**  


    Returns a number representing how long the cookie is valid for, in seconds. If set to `< 0`, a session cookie is issued. If set to `0`, the cookie is deleted.

-   **[getName()](#getname)**  


    Returns the name of the cookie. Can't be `null`.

-   **[getPath()](#getpath)**  


    Returns the path from which you can retrieve the cookie. If `null` or blank, the location is set to root, or “/”.

-   **[getSameSite()](#getsamesite)**  


    Returns the value for the `SameSite` attribute of the cookie.

-   **[getValue()](#getvalue)**  


    Returns the data captured in the cookie, such as Session ID.

-   **[isSecure()](#issecure)**  


    Returns `true` if the cookie can only be accessed through HTTPS, otherwise returns `false`.

-   **[isHttpOnly()](#ishttponly)**  


    Returns `true` if client-side JavaScript is forbidden from accessing the cookie; otherwise returns `false`.


### getDomain()

Returns the name of the server making the request.

#### Signature

`public String getDomain()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getMaxAge()

Returns a number representing how long the cookie is valid for, in seconds. If set to `< 0`, a session cookie is issued. If set to `0`, the cookie is deleted.

#### Signature

`public Integer getMaxAge()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getName()

Returns the name of the cookie. Can't be `null`.

#### Signature

`public String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getPath()

Returns the path from which you can retrieve the cookie. If `null` or blank, the location is set to root, or “/”.

#### Signature

`public String getPath()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getSameSite()

Returns the value for the `SameSite` attribute of the cookie.

#### Signature

`public String getSameSite()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

**See Also**  


-   [web.dev: SameSite Cookies Explained](https://web.dev/samesite-cookies-explained/)

### getValue()

Returns the data captured in the cookie, such as Session ID.

#### Signature

`public String getValue()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### isSecure()

Returns `true` if the cookie can only be accessed through HTTPS, otherwise returns `false`.

#### Signature

`public Boolean isSecure()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

### isHttpOnly()

Returns `true` if client-side JavaScript is forbidden from accessing the cookie; otherwise returns `false`.

#### Signature

`public Boolean isHttpOnly()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

**See Also**  


-   [MDN Web Docs: Set-Cookie HTTP Response Header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie#httponly)

