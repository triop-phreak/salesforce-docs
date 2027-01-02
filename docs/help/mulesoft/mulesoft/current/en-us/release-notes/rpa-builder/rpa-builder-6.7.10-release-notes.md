---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0a0f88d42db05913854f63461aea4a6fd05e8e4d30c105c0bf30c1ab04581679
title: RPA Builder 6.7.10 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/rpa-builder/rpa-builder-6.7.10-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/rpa-builder/rpa-builder-6.7.10-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dc665a72f7e9c5e961a6fd54190f02dcac08f387cb1bdb9dbca54d6a97573b07
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# RPA Builder 6.7.10 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

RPA Builder is the on-premises application that enables you to build automations by specifying the
action steps of the process.

To take advantage of all new features, improvements, and bug fixes, ensure that you are using the
latest version of each RPA application.

## April 8, 2025

## What’s New

- The CefSharp.Common library is upgraded to version 131.3.50 to address reported security
  vulnerabilities.

- The Tomcat dependency is upgraded to version 9.0.105 to address reported security vulnerabilities.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application</th><th>Version</th></tr></thead><tbody><tr><td><p>RPA Recorder</p></td><td><p>6.6.0 and later</p></td></tr><tr><td><p>RPA Bot</p></td><td><p>1.0.0 and later</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The copyright info no longer shows outdated.</p></div></div></td><td><div><div><p>W-18213300</p></div></div></td></tr><tr><td><div><div><p>RPA Builder no longer shows an incorrect error message when an email address is entered in the RPA Manager URL field.</p></div></div></td><td><div><div><p>W-18168131</p></div></div></td></tr><tr><td><div><div><p>RPA Builder no longer shows a <code>Log file is used by another process</code> error when trying to export log files.</p></div></div></td><td><div><div><p>W-17691093</p></div></div></td></tr><tr><td><div><div><p>The browser Wizard no longer fails to display pages that use a specific authorization token.</p></div></div></td><td><div><div><p>W-17441100</p></div></div></td></tr><tr><td><div><div><p>RPA Builder setup no longer fails to start due to error <code>RPA Builder is running, please close it first and run this setup again</code> when RPA Builder was closed successfully.</p></div></div></td><td><div><div><p>W-17699307</p></div></div></td></tr></tbody></table>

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
