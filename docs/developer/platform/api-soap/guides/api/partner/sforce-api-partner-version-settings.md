---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62855db38ebb29d482467db48abb1c47fd70f93ade3dc97604f77008b4b34568
title: Package Versions and the Partner WSDL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/partner/sforce-api-partner-version-settings.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-partner-version-settings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9524ca7a4e7f09259f9090e887a02fd728f905fa9a7885b4b851277a84c81f0
products:
  - Salesforce Platform
---

# Package Versions and the Partner WSDL

The partner WSDL is loosely typed. This makes it more flexible for partners who want to integrate with multiple organizations. Default package versions for API calls provide fallback settings if package versions are not provided by an API call.

The behavior of a package in partner API calls is defined by the latest installed package version if the default value (`Not Specified`) is selected for the installed package. This means that behavior of package components, such as an Apex trigger, could change when a package is upgraded and that change would immediately impact the integration. Subscribers may want to select a specific version for an installed package for all partner API calls from client applications to ensure that subsequent installations of package versions do not affect their existing integrations.

An API client developer should communicate with the administrator of the default partner package version settings if these are two different roles in your organization and the developer recommends changing the settings. Alternatively, an API client developer can set the package versions in the [PackageVersionHeader](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-packageversionheader.md) SOAP header for the client.

A partner that is developing a package that references another package should always supply version information for the base package in their partner API calls. This ensures that the extension package is not affected by a component being deprecated in the base package.

The package version information for partner API calls is determined by the first match in the following settings.

- The PackageVersionHeader SOAP header.
- The default partner package version settings.

To configure default package versions for API calls with the partner WSDL, see [Package Version Settings](https://developer.salesforce.com/docs/platform/api/calls/calls-package-versions.md).
