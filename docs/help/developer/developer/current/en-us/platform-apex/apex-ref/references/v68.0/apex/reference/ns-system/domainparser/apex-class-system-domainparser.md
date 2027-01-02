---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfca5a8b2546823f2ce45b5a1d76704b033ab87cc1551ffbf9e06f5f991b8e46
title: DomainParser Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/domainparser/apex-class-system-domainparser.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-domainparser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12c42e9da62bfd9f2c8574d417b0ae9195d1948930a497e323e4749d372c725e
products:
  - Salesforce Platform
---

# DomainParser Class

Use the DomainParser class to parse a domain that Salesforce hosts for the org and extract information about the domain.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Examples

This example code parses the org’s Lightning domain and gets the My Domain name and domain type from the `System.Domain` object.


```apex
System.Domain d = DomainParser.parse('mycompany.lightning.force.com');
String myDomainName = d.getMyDomainName();
System.DomainType domainType = d.getDomainType();
```

This example code parses a known Visualforce URL to get the domain type, the org’s My Domain name, and the package name.


```apex
//Parse a known URL
System.Domain domain = DomainParser.parse('https://mycompany--abcpackage.vf.force.com');

//Get the domain type
System.DomainType domainType = domain.getDomainType(); // Returns VISUALFORCE_DOMAIN

//Get the org’s My Domain name
String myDomainName = domain.getMyDomainName(); // Returns mycompany

//Get the package name
String packageName = domain.getPackageName(); // Returns abcpackage
```

-   **[DomainParser Methods](#domainparser-methods)**  


## DomainParser Methods

The following are methods for `DomainParser`.

-   **[parse(hostname)](#parsehostname)**  


    Parses a passed hostname of a domain that Salesforce hosts for the org, and returns the [System.Domain](https://developer.salesforce.com/docs/platform/apex-ref/references/domain/apex-class-system-domain.md#domain-class).

-   **[parse(url)](#parseurl)**  


    Parses a passed uniform resource locator (URL) of a domain that Salesforce hosts for the org, and returns the [System.Domain](https://developer.salesforce.com/docs/platform/apex-ref/references/domain/apex-class-system-domain.md#domain-class).


### `parse(hostname)`

Parses a passed hostname of a domain that Salesforce hosts for the org, and returns the [System.Domain](https://developer.salesforce.com/docs/platform/apex-ref/references/domain/apex-class-system-domain.md#domain-class).

#### Signature

`public static System.Domain parse(String hostname)`



#### Parameters

-   **_hostname_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The label that identifies a Salesforce host, including all subdomains but without the protocol, path, or any parameters. For example, `mycompany.my.site.com` or `mycompany--sandbox1.sandbox.my.salesforceforce.com`.

    If the hostname format is invalid, it isn’t a Salesforce hosted domain, or it isn’t owned by this org, this method throws an `InvalidParameterValueException`.


#### Return Value

Type: [System.Domain](https://developer.salesforce.com/docs/platform/apex-ref/references/domain/apex-class-system-domain.md#domain-class)

### `parse(url)`

Parses a passed uniform resource locator (URL) of a domain that Salesforce hosts for the org, and returns the [System.Domain](https://developer.salesforce.com/docs/platform/apex-ref/references/domain/apex-class-system-domain.md#domain-class).

#### Signature

`public static System.Domain parse(System.Url url)`



#### Parameters

-   **_url_**: Type: [System.Url](https://developer.salesforce.com/docs/platform/apex-ref/references/url/apex-methods-system-url.md#url-class) A uniform resource locator (URL) for a Salesforce org, including all subdomains and the protocol. For example, `https://mycompany--sandbox1.sandbox.my.salesforceforce.com`.

    The URL can also include paths and parameters. For example, `https://mycompany.my.site.com/en/us/help` or `https://mycompany.file.force.com/servlet/servlet.FileDownload?file=015300000000xvU`.

    If the URL format is invalid, it isn’t a Salesforce hosted domain, or it isn’t owned by this org, this method throws an `InvalidParameterValueException`.


#### Return Value

Type: [System.Domain](https://developer.salesforce.com/docs/platform/apex-ref/references/domain/apex-class-system-domain.md#domain-class)

