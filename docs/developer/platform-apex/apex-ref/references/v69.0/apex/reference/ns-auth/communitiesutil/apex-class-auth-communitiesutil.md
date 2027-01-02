---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ccab4f802ec43d04cc48dbf3e9079b401b703fabce549b1688faea9a2e0fda6
title: CommunitiesUtil Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/communitiesutil/apex-class-auth-communitiesutil.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-auth-communitiesutil.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93e2c81630e30f4859438ab148f137e42fa2ed19aa3c3492d3d93a668317b530
products:
  - Salesforce Platform
---

# CommunitiesUtil Class

Contains methods for getting information about an Experience Cloud user.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

## Example

The following example directs a guest (unauthenticated) user to one page, and authenticated users of the Experience Cloud site’s parent organization to another page.


```apex
if (Auth.CommunitiesUtil.isGuestUser())
    // Redirect to the login page if user is an unauthenticated user
    return new PageReference(LOGIN_URL);       

if (Auth.CommunitiesUtil.isInternalUser())
    // Redirect to the home page if user is an internal user
    return new PageReference(HOME_URL);       
```

## CommunitiesUtil Methods

The following are methods for `CommunitiesUtil`. All methods are static.

-   **[getLogoutUrl()](#getlogouturl)**  


    Returns the page to display after the current Experience Cloud user logs out.

-   **[getUserDisplayName()](#getuserdisplayname)**  


    Returns the current user’s Experience Cloud display name.

-   **[isGuestUser()](#isguestuser)**  


    Indicates whether the current user isn’t logged in to the Experience Cloud site. Redirect the user to log in, if necessary.

-   **[isInternalUser()](#isinternaluser)**  


    Indicates whether the current user is logged in as a member of the parent Salesforce organization, such as an employee.


### getLogoutUrl()

Returns the page to display after the current Experience Cloud user logs out.

#### Signature

`public static String getLogoutUrl()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getUserDisplayName()

Returns the current user’s Experience Cloud display name.

#### Signature

`public static String getUserDisplayName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### isGuestUser()

Indicates whether the current user isn’t logged in to the Experience Cloud site. Redirect the user to log in, if necessary.

#### Signature

`public static Boolean isGuestUser()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### isInternalUser()

Indicates whether the current user is logged in as a member of the parent Salesforce organization, such as an employee.

#### Signature

`public static Boolean isInternalUser()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

