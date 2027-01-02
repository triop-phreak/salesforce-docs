---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e1fce39acf8382cf90f49a513218f25f36631b37df31005c5cb9f381ebd6ef3
title: DomainCreator Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/domaincreator/apex-class-system-domaincreator.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-domaincreator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eee36188adcdf300b8bc6c99f8b2c29c691698dba056854c9d9713ce09bfd6be
products:
  - Salesforce Platform
---

# DomainCreator Class

Use the DomainCreator class to return a hostname specific to the org. For example, get the org’s Visualforce hostname. Values are returned as a hostname, such as `MyDomainName.lightning.force.com` where *MyDomainName* is a placeholder value.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Examples

This example code fetches the org’s My Domain login hostname and the Visualforce hostname for the `uat` package.


```apex
//Get the My Domain login hostname
String myDomainHostname = DomainCreator.getOrgMyDomainHostname();

//Get the Visualforce hostname
String vfHostname = DomainCreator.getVisualforceHostname('uat');
```

In this case, in a production org with a My Domain name of `mycompany`, `myDomainHostname` returns `mycompany.my.salesforce.com`. And in the same production org, `vfHostname` returns `mycompany--uat.vf.force.com`.

This example code creates a link to a Salesforce Account record. It gets the Lightning hostname associated with this org. It then gets the Account record ID and uses concatenation to build the link URL.


```apex
//Get the org’s Lightning hostname
String myLightningHostname = DomainCreator.getLightningHostname();
 
//Get the ID of a record Account with the name ‘Acme’
Account acct = [SELECT Id FROM Account WHERE Name = 'Acme' WITH USER_MODE LIMIT 1];
 
//Build the URL to view the account record
String fullRecordURL = 'https://' + myLightningHostname + '/lightning/r/Account/' + acct.Id + '/view';
```

-   **[DomainCreator Methods](#domaincreator-methods)**  


## DomainCreator Methods

The following are methods for `DomainCreator`.

-   **[getContentHostname()](#getcontenthostname)**  


    Returns the hostname for content stored in the org, such as files.

-   **[getExperienceCloudSitesBuilderHostname()](#getexperiencecloudsitesbuilderhostname)**  


    Returns the hostname to access Experience Builder for the org’s Experience Cloud sites.

-   **[getExperienceCloudSitesHostname()](#getexperiencecloudsiteshostname)**  


    Returns the system-managed hostname for the org’s Experience Cloud sites, such as `ExperienceCloudSitesSubdomainName.force.com`, where *ExperienceCloudSitesSubdomainName* is a placeholder value. If Digital Experiences aren’t enabled, this method throws an `InvalidParameterValueException`.

-   **[getExperienceCloudSitesLivePreviewHostname()](#getexperiencecloudsiteslivepreviewhostname)**  


    Returns the hostname to access Experience Builder Live Preview for the org’s Experience Cloud sites.

-   **[getExperienceCloudSitesPreviewHostname()](#getexperiencecloudsitespreviewhostname)**  


    Returns the hostname to access Experience Builder Preview for the org’s Experience Cloud sites.

-   **[getLightningContainerComponentHostname(packageName)](#getlightningcontainercomponenthostnamepackagename)**  


    Returns the hostname for the org’s Lightning Container Components.

-   **[getLightningHostname()](#getlightninghostname)**  


    Returns the hostname for the org’s Lightning pages.

-   **[getOrgMyDomainHostname()](#getorgmydomainhostname)**  


    Returns the hostname for the org’s My Domain login domain.

-   **[getSalesforceSitesHostname()](#getsalesforcesiteshostname)**  


    Returns the hostname for the org’s Salesforce Sites. If Salesforce Sites aren’t enabled, this method throws an `InvalidParameterValueException`.

-   **[getSetupHostname()](#getsetuphostname)**  


    Returns the hostname for the org’s setup domain, which hosts Setup pages in Salesforce.

-   **[getVisualforceHostname(packageName)](#getvisualforcehostnamepackagename)**  


    Returns the hostname for the org’s Visualforce pages.


### `getContentHostname()`

Returns the hostname for content stored in the org, such as files.

#### Signature

`public static String getContentHostname()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### `getExperienceCloudSitesBuilderHostname()`

Returns the hostname to access Experience Builder for the org’s Experience Cloud sites.

#### Signature

`public static String getExperienceCloudSitesBuilderHostname()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### `getExperienceCloudSitesHostname()`

Returns the system-managed hostname for the org’s Experience Cloud sites, such as `ExperienceCloudSitesSubdomainName.force.com`, where *ExperienceCloudSitesSubdomainName* is a placeholder value. If Digital Experiences aren’t enabled, this method throws an `InvalidParameterValueException`.

#### Signature

`public static String getExperienceCloudSitesHostname()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### `getExperienceCloudSitesLivePreviewHostname()`

Returns the hostname to access Experience Builder Live Preview for the org’s Experience Cloud sites.

#### Signature

`public static String getExperienceCloudSitesLivePreviewHostname()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### `getExperienceCloudSitesPreviewHostname()`

Returns the hostname to access Experience Builder Preview for the org’s Experience Cloud sites.

#### Signature

`public static String getExperienceCloudSitesPreviewHostname()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### `getLightningContainerComponentHostname(packageName)`

Returns the hostname for the org’s Lightning Container Components.

#### Signature

`public static String getLightningContainerComponentHostname(String packageName)`



#### Parameters

-   **_packageName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The package name for this component.

    If packageName is `null`, this method uses the org’s namespace prefix as the package name. Otherwise, it uses the default namespace.


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### `getLightningHostname()`

Returns the hostname for the org’s Lightning pages.

#### Signature

`public static String getLightningHostname()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### `getOrgMyDomainHostname()`

Returns the hostname for the org’s My Domain login domain.

#### Signature

`public static String getOrgMyDomainHostname()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### `getSalesforceSitesHostname()`

Returns the hostname for the org’s Salesforce Sites. If Salesforce Sites aren’t enabled, this method throws an `InvalidParameterValueException`.

#### Signature

`public static String getSalesforceSitesHostname()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### `getSetupHostname()`

Returns the hostname for the org’s setup domain, which hosts Setup pages in Salesforce.

#### Signature

`public static String getSetupHostname()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### `getVisualforceHostname(packageName)`

Returns the hostname for the org’s Visualforce pages.

#### Signature

`public static String getVisualforceHostname(String packageName)`



#### Parameters

-   **_packageName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The package name for this component.

    If packageName is `null`, this method uses the org’s namespace prefix as the package name. Otherwise, it uses the default namespace.


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

