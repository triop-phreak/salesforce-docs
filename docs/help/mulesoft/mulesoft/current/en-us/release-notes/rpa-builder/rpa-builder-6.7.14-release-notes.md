---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 70cf8fac0c65b7bd81ef1ad0bf04c5595e09466a65ffebecc910d52c8bbd9bb6
title: RPA Builder 6.7.14 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/rpa-builder/rpa-builder-6.7.14-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/rpa-builder/rpa-builder-6.7.14-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f961c8dcac6e67e0dfa533c5b4705ff3fdc8be0e9d5e151e64755c5f15eb75d0
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# RPA Builder 6.7.14 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

RPA Builder is the on-premises application that enables you to build automations by specifying the
action steps of the process.

To take advantage of all new features, improvements, and bug fixes, ensure that you are using the
latest version of each RPA application.

## October 21, 2025

## What’s New

- The Tomcat dependency is upgraded to version 9.0.108 to address reported security vulnerabilities.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application</th><th>Version</th></tr></thead><tbody><tr><td><p>RPA Recorder</p></td><td><p>6.6.0 and later</p></td></tr><tr><td><p>RPA Bot</p></td><td><p>1.0.0 and later</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The Read mail action no longer fails when saving email attachments with long filenames that exceed Windows file path limitations.</p></div></div></td><td><div><div><p>W-19615020</p></div></div></td></tr></tbody></table>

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
