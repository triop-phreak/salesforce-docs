---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9386f66689afca53ea9a1405785178a31e001aaa2195fb75575c4a878e37c1d
title: UserInfo Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/userinfo/apex-methods-system-userinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-userinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a7980062dda10e7321174230de09cadb4c82d73095b4a6667ad162774b77453
products:
  - Salesforce Platform
---

# UserInfo Class

Contains methods for obtaining information about the context user.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## UserInfo Methods

The following are methods for `UserInfo`. All methods are static.

-   **[getCurrentUvid()](#getcurrentuvid)**  


    Returns the context guest user’s unique visitor ID (UVID).

-   **[getDefaultCurrency()](#getdefaultcurrency)**  


    Returns the context user's default currency code for multiple currency organizations or the organization's currency code for single currency organizations.

-   **[getFirstName()](#getfirstname)**  


    Returns the context user's first name

-   **[getLanguage()](#getlanguage)**  


    Returns the context user's language

-   **[getLastName()](#getlastname)**  


    Returns the context user's last name

-   **[getLocale()](#getlocale)**  


    Returns the context user's locale.

-   **[getName()](#getname)**  


    Returns the context user's full name. The format of the name depends on the language preferences specified for the organization.

-   **[getOrganizationId()](#getorganizationid)**  


    Returns the context organization's ID.

-   **[getOrganizationName()](#getorganizationname)**  


    Returns the context organization's company name.

-   **[getProfileId()](#getprofileid)**  


    Returns the context user's profile ID.

-   **[getSessionId()](#getsessionid)**  


    Returns the session ID for the current session.

-   **[getTimeZone()](#gettimezone)**  


    Returns the current user’s local time zone.

-   **[getUiTheme()](#getuitheme)**  


    Returns the preferred theme for the current user. Use `getUiThemeDisplayed` to determine the theme actually displayed to the current user.

-   **[getUiThemeDisplayed()](#getuithemedisplayed)**  


    Returns the theme being displayed for the current user.

-   **[getUserEmail()](#getuseremail)**  


    Returns the current user’s email address.

-   **[getUserId()](#getuserid)**  


    Returns the context user's ID

-   **[getUserName()](#getusername)**  


    Returns the context user's login name.

-   **[getUserRoleId()](#getuserroleid)**  


    Returns the context user's role ID.

-   **[getUserType()](#getusertype)**  


    Returns the context user's type.

-   **[hasPackageLicense(packageId)](#haspackagelicensepackageid)**  


    Returns `true` if the context user has a license to the managed package via a package license only. Otherwise, returns `false`.

-   **[isCurrentUserLicensed(namespace)](#iscurrentuserlicensednamespace)**  


    Returns `true` if the context user has a license to any managed package denoted by the namespace. Otherwise, returns `false`.

-   **[isCurrentUserLicensedForPackage(packageID)](#iscurrentuserlicensedforpackagepackageid)**  


    Returns `true` if the context user has a license to the managed package denoted by the package ID. Otherwise, returns `false`. If the context user has access, it’s determined either via the package license or a namespace permission set license for the package namespace.

-   **[isMultiCurrencyOrganization()](#ismulticurrencyorganization)**  


    Specifies whether the organization uses multiple currencies.


### `getCurrentUvid()`

Returns the context guest user’s unique visitor ID (UVID).

#### Signature

`public static String getCurrentUvid()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

If a UVID isn’t available, returns `null`.

### getDefaultCurrency()

Returns the context user's default currency code for multiple currency organizations or the organization's currency code for single currency organizations.

#### Signature

`public static String getDefaultCurrency()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

**note:** For Apex saved using Salesforce API version 22.0 or earlier, `getDefaultCurrency` returns `null` for single currency organizations.

### getFirstName()

Returns the context user's first name

#### Signature

`public static String getFirstName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getLanguage()

Returns the context user's language

#### Signature

`public static String getLanguage()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getLastName()

Returns the context user's last name

#### Signature

`public static String getLastName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getLocale()

Returns the context user's locale.

#### Signature

`public static String getLocale()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Example


```apex
String result = UserInfo.getLocale();
Assert.areEqual('en_US', result);
```

### getName()

Returns the context user's full name. The format of the name depends on the language preferences specified for the organization.

#### Signature

`public static String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

The format is one of the following:

-   FirstName LastName
-   LastName, FirstName

### getOrganizationId()

Returns the context organization's ID.

#### Signature

`public static String getOrganizationId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getOrganizationName()

Returns the context organization's company name.

#### Signature

`public static String getOrganizationName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getProfileId()

Returns the context user's profile ID.

#### Signature

`public static String getProfileId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getSessionId()

Returns the session ID for the current session.

#### Signature

`public static String getSessionId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

You can use `getSessionId()` both synchronously and asynchronously. In asynchronous Apex (Batch, Future, Queueable, or Scheduled Apex), this method returns the session ID only when the code is run by an active, valid user. When the code is run by an internal user, such as the automated process user or a proxy user, the method returns `null`.

As a best practice, ensure that your code handles both cases: when a session ID is or is not available.

**note:** If you use a JWT-based access token for session authentication, you can’t use `UserInfo.getSessionId()`. To use `UserInfo.getSessionId()`, use an opaque access token instead. Ensure that the “Issue JSON Web Token (JWT)-based access tokens for named users” setting isn’t selected for your external client app or connected app.

### getTimeZone()

Returns the current user’s local time zone.

#### Signature

`public static System.TimeZone getTimeZone()`



#### Return Value

Type: [System.TimeZone](https://developer.salesforce.com/docs/platform/apex-ref/references/timezone/apex-methods-system-timezone.md#timezone-class)

#### Example


```apex
TimeZone tz = 
  UserInfo.getTimeZone();
System.debug(
  'Display name: ' + 
  tz.getDisplayName());
System.debug(
  'ID: ' + 
  tz.getID());

```

### getUiTheme()

Returns the preferred theme for the current user. Use `getUiThemeDisplayed` to determine the theme actually displayed to the current user.

#### Signature

`public static String getUiTheme()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

The preferred theme for the current user.

Valid values include:

-   `Theme1`—Obsolete Salesforce theme
-   `Theme2`—Salesforce Classic 2005 user interface theme
-   `Theme3`—Salesforce Classic 2010 user interface theme
-   `Theme4d`—Modern “Lightning Experience” Salesforce theme
-   `Theme4t`—Salesforce mobile app theme
-   `Theme4u`—Lightning Console theme
-   `PortalDefault`—Salesforce Customer Portal theme that applies to Customer Portals only and not to Experience Builder sites
-   `Webstore`—AppExchange theme

### getUiThemeDisplayed()

Returns the theme being displayed for the current user.

#### Signature

`public static String getUiThemeDisplayed()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

The theme being displayed for the current user

Valid values include:

-   `Theme1`—Obsolete Salesforce theme
-   `Theme2`—Salesforce Classic 2005 user interface theme
-   `Theme3`—Salesforce Classic 2010 user interface theme
-   `Theme4d`—Modern “Lightning Experience” Salesforce theme
-   `Theme4t`—Salesforce mobile app theme
-   `Theme4u`—Lightning Console theme
-   `PortalDefault`—Salesforce Customer Portal theme that applies to Customer Portals only and not to Experience Builder sites
-   `Webstore`—AppExchange theme

### getUserEmail()

Returns the current user’s email address.

#### Signature

`public static String getUserEmail()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Example


```apex
String emailAddress = 
  UserInfo.getUserEmail();
System.debug(
  'Email address: ' + 
  emailAddress);

```

### getUserId()

Returns the context user's ID

#### Signature

`public static String getUserId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getUserName()

Returns the context user's login name.

#### Signature

`public static String getUserName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getUserRoleId()

Returns the context user's role ID.

#### Signature

`public static String getUserRoleId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getUserType()

Returns the context user's type.

#### Signature

`public static String getUserType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### hasPackageLicense(packageId)

Returns `true` if the context user has a license to the managed package via a package license only. Otherwise, returns `false`.

#### Signature

`public static Boolean hasPackageLicense(ID packageID)`



#### Parameters

-   **_packageID_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

### isCurrentUserLicensed(namespace)

Returns `true` if the context user has a license to any managed package denoted by the namespace. Otherwise, returns `false`.

#### Signature

`public static Boolean isCurrentUserLicensed(String namespace)`



#### Parameters

-   **_namespace_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

A `TypeException` is thrown if _namespace_ is an invalid type.

### isCurrentUserLicensedForPackage(packageID)

Returns `true` if the context user has a license to the managed package denoted by the package ID. Otherwise, returns `false`. If the context user has access, it’s determined either via the package license or a namespace permission set license for the package namespace.

#### Signature

`public static Boolean isCurrentUserLicensedForPackage(ID packageID)`



#### Parameters

-   **_packageID_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

Retrieve _packageID_ at runtime, with the [getCurrentPackageId()](https://developer.salesforce.com/docs/platform/apex-ref/references/packaging/apex-class-system-packaging.md#getcurrentpackageid) method. Then, use `packageId` to confirm that the contextual user is licensed to use that managed package.

A `TypeException` is thrown if `packageID` is an invalid type or is the ID of an unlocked or unmanaged package.

**See Also**  


-   [*Set Up and Maintain Your Salesforce Organization*: Manage Licenses for Installed Packages](https://help.salesforce.com/s/articleView?id=xcloud.distribution_managing_licenses.htm&type=5)

### isMultiCurrencyOrganization()

Specifies whether the organization uses multiple currencies.

#### Signature

`public static Boolean isMultiCurrencyOrganization()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

