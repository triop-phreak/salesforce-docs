---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 810e5004f819b221efdffcf6581ea91266b30ad5335556a97814610015490641
title: Network Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/network/apex-classes-network.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-network.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92a9512c715ac437dec53fe5f4a1bac9b67095a67aec1ebe532af25c4f9a18d6
products:
  - Salesforce Platform
---

# Network Class

Manage Experience Cloud sites.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

-   **[Network Constructors](#network-constructors)**  


    Create an instance of the `System.Network` class.

-   **[Network Methods](#network-methods)**  


    Get the default landing page, login page, and self-registration page of a site. Asynchronously create site users and records. Get the login and logout URLs for a site. Get a user’s current site. Map dashboards and Insights reports.


## Network Constructors

Create an instance of the `System.Network` class.

The following are constructors for `Network`.

-   **[Network()](#network)**  


    Creates a new instance of the `System.Network` class.


### Network()

Creates a new instance of the `System.Network` class.

#### Signature

`public Network()`



## Network Methods

Get the default landing page, login page, and self-registration page of a site. Asynchronously create site users and records. Get the login and logout URLs for a site. Get a user’s current site. Map dashboards and Insights reports.

The following are methods for `Network`. All methods are static.

-   **[communitiesLanding()](#communitieslanding)**  


    Returns a Page Reference to the default landing page for the Experience Cloud site. This is the first tab of the site.

-   **[createExternalUserAsync(user, contact, account)](#createexternaluserasyncuser-contact-account)**  


    Asynchronously creates an Experience Cloud site user for the given account or contact and associates it with the site. This method processes requests in batches and then sends an email with login information to the user.

-   **[createRecordAsync(processType, mbObject)](#createrecordasyncprocesstype-mbobject)**  


    Asynchronously creates case, lead, and custom object records. This method collects record creation requests and processes them in batches.

-   **[forwardToAuthPage(startURL)](#forwardtoauthpagestarturl)**  


    Returns a Page Reference to the default login page. StartURL is included as a query paremeter for where to redirect after a successful login.

-   **[getLoginUrl(networkId)](#getloginurlnetworkid)**  


    Returns the absolute URL of the login page used by the Experience Cloud site.

-   **[getLogoutUrl(networkId)](#getlogouturlnetworkid)**  


    Returns the absolute URL of the logout page used by the Experience Cloud site.

-   **[getNetworkId()](#getnetworkid)**  


    Returns the user’s current Experience Cloud site.

-   **[getSelfRegUrl(networkId)](#getselfregurlnetworkid)**  


    Returns the absolute URL of the self-registration page used by the Experience Cloud site.

-   **[loadAllPackageDefaultNetworkDashboardSettings()](#loadallpackagedefaultnetworkdashboardsettings)**  


    Maps the dashboards from the Salesforce Communities Management package onto each Experience Cloud site’s unconfigured dashboard settings. Returns the number of settings it configures.

-   **[loadAllPackageDefaultNetworkPulseSettings()](#loadallpackagedefaultnetworkpulsesettings)**  


    Maps the Insights reports from the Salesforce Communities Management package onto each Experience Cloud site’s unconfigured Insights settings. Returns the number of settings it configures.


### communitiesLanding()

Returns a Page Reference to the default landing page for the Experience Cloud site. This is the first tab of the site.

#### Signature

`public static String communitiesLanding()`



#### Return Value

Type: [PageReference](https://developer.salesforce.com/docs/platform/apex-ref/references/pagereference/apex-system-pagereference.md)

#### Usage

If digital experiences isn’t enabled for the user’s org or the user is currently in the internal org, returns `null`.

### `createExternalUserAsync(user, contact, account)`

Asynchronously creates an Experience Cloud site user for the given account or contact and associates it with the site. This method processes requests in batches and then sends an email with login information to the user.

#### Signature

`public static String createExternalUserAsync(SObject user, SObject contact, SObject account)`



#### Parameters

-   **_user_**: Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) (optional) Information required to create a user.
-   **_contact_**: Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) (optional) The contact you want to associate the user with.
-   **_account_**: Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) The account you want to associate the user with.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

Returns the UUID for the site user.

### `createRecordAsync(processType, mbObject)`

Asynchronously creates case, lead, and custom object records. This method collects record creation requests and processes them in batches.

#### Signature

`public static String createRecordAsync(String processType, SObject mbObject)`



#### Parameters

-   **_processType_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The process you use to create records.
-   **_mbObject_**: Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) The records created for objects. Objects must be supported by the high-volume record creation.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

Returns the UUID for the record created.

### forwardToAuthPage(startURL)

Returns a Page Reference to the default login page. StartURL is included as a query paremeter for where to redirect after a successful login.

#### Signature

`public static PageReference forwardToAuthPage(String startURL)`



#### Parameters

-   **_startURL_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [PageReference](https://developer.salesforce.com/docs/platform/apex-ref/references/pagereference/apex-system-pagereference.md)

#### Usage

If digital experiences isn’t enabled for the user’s org or the user is currently in the internal org, returns `null`.

### getLoginUrl(networkId)

Returns the absolute URL of the login page used by the Experience Cloud site.

#### Signature

`public static String getLoginUrl(String networkId)`



#### Parameters

-   **_networkId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The ID of the Experience Cloud site you’re retrieving this information for.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

Returns the full URL for the Lightning Platform or Experience Builder page used as the login page in the Experience Cloud site.

### getLogoutUrl(networkId)

Returns the absolute URL of the logout page used by the Experience Cloud site.

#### Signature

`public static String getLogoutUrl(String networkId)`



#### Parameters

-   **_networkId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The ID of the Experience Cloud site you’re retrieving this information for.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

Returns the full URL for the Lightning Platform page, Experience Builder page, or Web page used as the logout page in the Experience Cloud site.

### getNetworkId()

Returns the user’s current Experience Cloud site.

#### Signature

`public static String getNetworkId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

If digital experiences isn’t enabled for the user’s org or the user is currently in the internal org, returns `null`.

### getSelfRegUrl(networkId)

Returns the absolute URL of the self-registration page used by the Experience Cloud site.

#### Signature

`public static String getSelfRegUrl(String networkId)`



#### Parameters

-   **_networkId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The ID of the Experience Cloud site you’re retrieving this information for.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

Returns the full URL for the Lightning Platform or Experience Builder page used as the self-registration page in the Experience Cloud site.

### loadAllPackageDefaultNetworkDashboardSettings()

Maps the dashboards from the Salesforce Communities Management package onto each Experience Cloud site’s unconfigured dashboard settings. Returns the number of settings it configures.

#### Signature

`public static Integer loadAllPackageDefaultNetworkDashboardSettings()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

If digital experiences is enabled, and the Salesforce Communities Management package is installed, maps the dashboards provided in the package onto each Experience Cloud site’s unconfigured dashboard settings. Returns the number of settings it configures. This method is invoked automatically during site creation and package installation, but isn’t typically invoked manually.

If digital experiences isn’t enabled for the user’s org or the user is in the internal org, returns `0`.

### loadAllPackageDefaultNetworkPulseSettings()

Maps the Insights reports from the Salesforce Communities Management package onto each Experience Cloud site’s unconfigured Insights settings. Returns the number of settings it configures.

#### Signature

`public static Integer loadAllPackageDefaultNetworkPulseSettings()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

If digital experiences is enabled, and the Salesforce Communities Management package is installed, maps the Insights reports provided in the package onto each Experience Cloud site’s unconfigured Insights settings. Returns the number of settings it configures. This method is invoked automatically during site creation and package installation, but isn’t typically invoked manually.

If digital experiences isn’t enabled for the user’s org or the user is in the internal org, returns `0`.

