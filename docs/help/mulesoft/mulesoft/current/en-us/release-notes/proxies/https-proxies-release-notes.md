---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e0a04906fde55418d3d38caef56f86fcea988f2aefbc277de7b66dbc29fe796b
title: HTTP and HTTPs Proxies
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/proxies/https-proxies-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/proxies/https-proxies-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 629f956883f30ec9347c152e4f35c8e403d45991ed5685ed7954785de84fac8c
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
keywords: mule, proxies, https, https-proxies, http, http-proxies, api-manager-proxies, release notes
---

# HTTP and HTTPs Proxies

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 2.1.1

**October 24, 2024**

### Minimum Mule Version

**Mule 4.1.1**

### What’s New

- Anypoint Connector for HTTP (HTTP Connector), a proxy dependency, has been upgraded to version
  1.10.1.

  For more information about the HTTP Connector release, see
  [HTTP Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/connector-http).

## 2.1.0

**February 7, 2024**

### Minimum Mule Version

**Mule 4.1.1**

### New Features and Enhancements

- This proxy version is now compatible with Java 17.

- Anypoint Connector for HTTP (HTTP Connector), a proxy dependency, is now upgraded to version
  1.9.0.

  For more information about the HTTP Connector release, see
  [HTTP Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/connector-http).

## 2.0.5

**November 17, 2022**

### Minimum Mule Version

**Mule 4.1.1**

### New Features and Enhancements

- HTTP Connector upgraded from version 1.6.0 to version 1.7.2.

## 2.0.4

**June 1, 2022**

### Minimum Mule Version

**Mule 4.1.1**

### Fixed Issues

- Performing a POST request when the implementation times out no longer causes the original payload
  to be returned in the response.

## 2.0.3

**December 7, 2021**

### Minimum Mule Version

**Mule 4.1.1**

### New Features and Enhancements

- HTTP Connector upgraded from version 1.5.17 to version 1.6.0.

## 2.0.2

**April 6, 2021**

### Minimum Mule Version

**Mule 4.1.1**

### Fixed Issues

- Implementation path does not include a trailing slash when it is not explicitly called for.
  (SE-19062)

## 2.0.1

**August 12, 2020**

### Minimum Mule Version

**Mule 4.1.1**

### Fixed Issues

- When no cipher suite is selected for the TLS configuration in Secret Manager, the proxy is
  generated with `enabledCipherSuites=""`. This issue caused all requests to fail. (SE-15303)

## 2.0.0

**Apr 30, 2020**

### Minimum Mule Version

**Mule 4.1.1**

### New Features and Enhancements

- HTTP Connector upgraded from version 1.5.7 to version 1.5.17.

- Several performance improvements introduced.

- Added annotation to
  [ignore base path](https://docs.mulesoft.com/mule-gateway/policies-resource-level-config-uri-regex#when-to-use-ignoringbasepath)
  when applying Resource-Level policies.

## 1.1.4

**Apr 30, 2020**

### Minimum Mule Version

**Mule 4.1.1**

### New Features and Enhancements

- HTTP Connector upgraded from version 1.5.7 to version 1.5.17.

- Several performance improvements introduced.

## 1.1.3

**Sep 3, 2019**

### Minimum Mule Version

**Mule 4.1.1**

### New Features and Enhancements

- HTTP Connector upgraded from version 1.4.0 to version 1.5.7.

### Fixed Issues

- Proxies no longer handle cookies by default. To re-enable proxies, you must import the proxy
  application to Anypoint Studio, and then modify the HTTP Request configuration. From **HTTP
  Request Configuration** > **Settings**, select the **Enable cookies** check box to access this
  feature.

## 1.1.2

**Nov 1, 2018**

### Minimum Mule Version

**Mule 4.1.1**

### New Features and Enhancements

- Mule Maven Plugin upgraded from version 3.1.2 to version 3.2.0.

- HTTP Connector upgraded from version 1.1.1 to version 1.4.0.

- Improved DataWeave expression to handle implementation URLs ending with "/".

## 1.1.1

**May 14, 2018**

### Minimum Mule Version

**Mule 4.1.0**

### New Features and Enhancements

- Proxy is refactored so that it can be easily imported using MuleSoft Anypoint Studio.

- Mule Maven Plugin upgraded from version 3.1.0 to version 3.1.2.

- Light-weight proxies are introduced.

## 1.1.0

**Jan 25, 2018**

### Minimum Mule Version

**Mule 4.1.0**

### New Features and Enhancements

- Properties are parametrization and poperty names are normalized.

- HTTPs request updated to include Keystore when making requests.

## 1.0.0

**Nov 16, 2017**

Initial release

### Minimum Mule Version

**Mule 4.0.0**

## See Also

- [HTTP Connector release notes](https://docs.mulesoft.com/release-notes/connector/connector-http)

- [Known Issues](https://help.salesforce.com/s/issues)
