---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4a9e9cdb113a2f56e7ea0d93834f9c609d6d600a213c95a6ec4e21d443f99abe
title: RPA Builder 6.7.2 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/rpa-builder/rpa-builder-6.7.2-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/rpa-builder/rpa-builder-6.7.2-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 79bbb9a4db89abf90c40016539b7870d91a618e0f20869368d02c80fdd0ebf1c
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# RPA Builder 6.7.2 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

RPA Builder is the on-premises application that enables you to build automations by specifying the
action steps of the process.

To take advantage of all new features, improvements, and bug fixes, ensure that you are using the
latest version of each RPA application.

## September 27, 2024

## What’s New

- The `StNetSh.exe` tool, part of the RPA Builder setup, now includes a digital signature to prevent
  security warnings.

- The Google Chrome driver is updated to version 130.

- The MS Edge driver is updated to version 129.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application</th><th>Version</th></tr></thead><tbody><tr><td><p>RPA Recorder</p></td><td><p>6.6.0 and later</p></td></tr><tr><td><p>RPA Bot</p></td><td><p>1.0.0 and later</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Execute Excel Macro no longer shows an incorrect error message when including it inside an Excel Session.</p></div></div></td><td><div><div><p>W-16603539</p></div></div></td></tr><tr><td><div><div><p>Run Program no longer truncates the command line to 1024 characters.</p></div></div></td><td><div><div><p>W-16721834</p></div></div></td></tr><tr><td><div><div><p>Read Email no longer fails to download and save mail attachments.</p></div></div></td><td><div><div><p>W-16723360</p></div></div></td></tr><tr><td><div><div><p>The logfile no longer shows entire array values to improve readability.</p></div></div></td><td><div><div><p>W-16760451</p></div></div></td></tr><tr><td><div><div><p>RPA Builder no longer causes an error when using Json Query inside a loop.</p></div></div></td><td><div><div><p>W-16766643</p></div></div></td></tr><tr><td><div><div><p>Using the Exchange protocol in Mail Session no longer throws an error.</p></div></div></td><td><div><div><p>W-16793354</p></div></div></td></tr></tbody></table>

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

3.  In RPA Manager, create a new OAuth Credential global variable in the credential pool.

4.  Map the new global variable with the updated OAuth Credentials activity parameters in the
    corresponding run configurations.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Troubleshooting Microsoft Azure Setup](https://docs.mulesoft.com/rpa-builder/latest/troubleshooting-azure-oauth-setup)

- [Known Issues](https://help.salesforce.com/s/issues)
