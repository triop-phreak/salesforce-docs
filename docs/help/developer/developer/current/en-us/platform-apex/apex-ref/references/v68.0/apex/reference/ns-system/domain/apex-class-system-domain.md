---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3319c5cc56c21bd52c05cc6c4d42e2e92c4b037cc4944e603c3cf840f526c838
title: Domain Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/domain/apex-class-system-domain.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-domain.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 744050df4fb8340c8259152f4e417483e7535fa641ebd04184ba3cbdcfc71076
products:
  - Salesforce Platform
---

# Domain Class

Represents an existing domain hosted by Salesforce that serves the org or its content. Contains methods to obtain information about these domains, such as the domain type, My Domain name, and sandbox name.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Use the Domain class to obtain information about the domains that Salesforce hosts for your org. This class only applies to domains hosted by Salesforce, and can’t be used to generate a new domain.

## Example

This code uses the [System.DomainParser](https://developer.salesforce.com/docs/platform/apex-ref/references/domainparser/apex-class-system-domainparser.md#domainparser-class) class to parse a hostname. It then gets the associated domain type.


```apex
System.Domain d = DomainParser.parse('mycompany.lightning.force.com');
String myDomainName = d.getMyDomainName();
System.DomainType domainType = d.getDomainType();
```

-   **[Domain Methods](#domain-methods)**  


## Domain Methods

The following are methods for `Domain`.

-   **[getDomainType()](#getdomaintype)**  


    Returns the domain’s type, such as `CONTENT_DOMAIN`, `EXPERIENCE_CLOUD_SITES_DOMAIN`, or `LIGHTNING_DOMAIN`.

-   **[getMyDomainName()](#getmydomainname)**  


    Returns the domain’s My Domain name.

-   **[getPackageName()](#getpackagename)**  


    For a domain that includes the package name, such as a Lightning Component domain or Visualforce page domain, returns the package name. For a domain that doesn’t contain a package name, this method returns `null`.

-   **[getSandboxName()](#getsandboxname)**  


    For a sandbox org domain, returns the sandbox name. For a production org domain, returns `null`.

-   **[getSitesSubdomainName()](#getsitessubdomainname)**  


    For a system-managed Experience Cloud site domain or Salesforce Site domain, returns the sites subdomain name. If [enhanced domains](https://help.salesforce.com/s/articleView?id=domain_name_enhanced.htm) are enabled, this method always returns `null`. When enhanced domains are enabled, the org’s My Domain name is the subdomain for the system-managed domains for Experience Cloud sites and Salesforce Sites domains.


### `getDomainType()`

Returns the domain’s type, such as `CONTENT_DOMAIN`, `EXPERIENCE_CLOUD_SITES_DOMAIN`, or `LIGHTNING_DOMAIN`.

#### Signature

`public System.DomainType getDomainType()`



#### Return Value

Type: [System.DomainType](https://developer.salesforce.com/docs/platform/apex-ref/references/domaintype/apex-enum-system-domaintype.md)

### `getMyDomainName()`

Returns the domain’s My Domain name.

#### Signature

`public String getMyDomainName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### `getPackageName()`

For a domain that includes the package name, such as a Lightning Component domain or Visualforce page domain, returns the package name. For a domain that doesn’t contain a package name, this method returns `null`.

#### Signature

`public String getPackageName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### `getSandboxName()`

For a sandbox org domain, returns the sandbox name. For a production org domain, returns `null`.

#### Signature

`public String getSandboxName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### `getSitesSubdomainName()`

For a system-managed Experience Cloud site domain or Salesforce Site domain, returns the sites subdomain name. If [enhanced domains](https://help.salesforce.com/s/articleView?id=domain_name_enhanced.htm) are enabled, this method always returns `null`. When enhanced domains are enabled, the org’s My Domain name is the subdomain for the system-managed domains for Experience Cloud sites and Salesforce Sites domains.

#### Signature

`public String getSitesSubdomainName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

