---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 77370e15c1ffa48492e3f198a1906dacb9bffe4aa72834d516cde01cc5991658
title: RPA Builder 6.7.12 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/rpa-builder/rpa-builder-6.7.12-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/rpa-builder/rpa-builder-6.7.12-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a831c0dd8ea08f155c48bcdf477fb8f23f0c602d2c6f79c2a6b5e6dd1dbd3756
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# RPA Builder 6.7.12 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

RPA Builder is the on-premises application that enables you to build automations by specifying the
action steps of the process.

To take advantage of all new features, improvements, and bug fixes, ensure that you are using the
latest version of each RPA application.

## July 31, 2025

## What’s New

- The CefSharp.Common library is upgraded to address reported security vulnerabilities.

- The Tomcat dependency is upgraded to version 9.0.106 to address reported security vulnerabilities.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application</th><th>Version</th></tr></thead><tbody><tr><td><p>RPA Recorder</p></td><td><p>6.6.0 and later</p></td></tr><tr><td><p>RPA Bot</p></td><td><p>1.0.0 and later</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>RPA Builder now accepts both Unix and Windows ZIP file formats for analysis packages, preventing loading errors when packages use different internal path separators.</p></div></div></td><td><div><div><p>W-19076042</p></div></div></td></tr><tr><td><div><div><p>The Tomcat dependency is upgraded to version 9.0.106 to address reported security vulnerabilities</p></div></div></td><td><div><div><p>W-18849660</p></div></div></td></tr><tr><td><div><div><p>The OAuth login dialog no longer throws assembly loading errors when authenticating.</p></div></div></td><td><div><div><p>W-19083573</p></div></div></td></tr><tr><td><div><div><p>The CefSharp.Common library is upgraded to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-18748769</p></div></div></td></tr></tbody></table>

## Migrating OAuth Credentials

As part of the enhancement to Mail Session (OAuth) and the OAuth Credentials activity parameter, RPA
Builder 6.7.0 and later versions automatically detect and update any existing OAuth Credentials and
remove all existing mappings of this activity parameter. RPA Builder appends `_updated` to migrated
activity parameters.

If your automation projects used OAuth Credentials, follow these steps after upgrading from a
version earlier than RPA Builder 6.7.0 to complete the migration process:

1.  In RPA Builder, locate the updated OAuth Credentials activity parameters.

2.  Add the updated activity parameters to the corresponding workflows and map them to the
    corresponding Mail Session (OAuth) action steps.

3.  In RPA Manager, create a new OAuth Credentials global variable in the credential pool.

4.  Map the new global variable with the updated OAuth Credentials activity parameters in the
    corresponding run configurations.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
