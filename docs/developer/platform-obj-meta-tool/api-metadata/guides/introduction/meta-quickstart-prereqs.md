---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0ed09f30783e3d6a9c3cab8e23bd36549093851c92c827cf5ef072d1e7e9ccc
title: Prerequisites to Build Client Applications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-quickstart-prereqs.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-quickstart-prereqs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8df9a0fbf9ad1041e884144f6857f7e25c581f6881458d97785f0326d0ba5d6
products:
  - Salesforce Platform
---

# Prerequisites to Build Client Applications

Make sure that you complete these prerequisites before you start using Metadata API.

- Create a development environment.

  We strongly recommend that you use a sandbox, which is an exact replica of your production organization. Enterprise, Unlimited, and Performance Editions come with free developer sandboxes. For more information, see [`http://www.salesforce.com/platform/cloud-infrastructure/sandbox.jsp`](http://www.salesforce.com/platform/cloud-infrastructure/sandbox.jsp).

  Alternatively, you can use a Developer Edition (DE) org. A DE org provides access to all features that are available with Enterprise Edition, but is limited by the number of users and the amount of storage space. A DE org isn’t a copy of your production org/ It provides an environment where you can build and test your solutions without affecting your organization’s data. Developer Edition accounts are available for free at [`https://developer.salesforce.com/signup`](https://developer.salesforce.com/signup).

- Identify a user that has the API Enabled permission and the Modify Metadata Through Metadata API Functions permission or Modify All Data permission. These permissions are required to access Metadata API calls.

  **note:** If a user requires access to metadata but not to data, enable the [Modify Metadata Through Metadata API Functions](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-metadata-perm.md) permission. Otherwise, enable the Modify All Data permission.

- Install a SOAP client. Metadata API works with current SOAP development environments, including, but not limited to, Visual Studio® .NET and the Web Service Connector (WSC).

  In this document, we provide Java examples based on WSC and JDK 6 (Java Platform Standard Edition Development Kit 6). To run the samples, first download the latest force-wsc JAR file and its dependencies from [mvnrepository.com/artifact/com.force.api/force-wsc/](http://mvnrepository.com/artifact/com.force.api/force-wsc/). Dependencies are listed on the page when you select a version.

  **note:** Development platforms vary in their SOAP implementations. Implementation differences in certain development platforms can prevent access to some or all features in Metadata API.
