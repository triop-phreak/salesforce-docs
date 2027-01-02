---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 12bc2a9ce6a15628ffa4ba39b1c9ef9d89ca860baaeaf8eba0ec74f0f0633aec
title: RPA Builder 6.7.4 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/rpa-builder/rpa-builder-6.7.4-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/rpa-builder/rpa-builder-6.7.4-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: df52b9d3f63042351e08ea2791d97c985d819f764a24979b35e63da815f76d6e
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# RPA Builder 6.7.4 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

RPA Builder is the on-premises application that enables you to build automations by specifying the
action steps of the process.

To take advantage of all new features, improvements, and bug fixes, ensure that you are using the
latest version of each RPA application.

## January 13, 2025

## What’s New

- Submit Document to MuleSoft IDP and Retrieve Results from MuleSoft IDP action steps now include
  these inbound variables:

  - **Action ID**

  - **Action Version**

  - **Anypoint URL**

  - **Organisation ID**

    See
    [Submit Document to MuleSoft IDP](https://docs.mulesoft.com/rpa-builder/latest/toolbox-mulesoft-idp-submit-document-to-mulesoft-idp#inbound-variables).

- You can now define a custom attribute to read from when using the Get Web Element Text action
  step.

- RPA Builder now shows a detailed error message if an installed service or component is missing.

- The `stc_trace.log` file now includes the OS process ID in the workflow header section.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application</th><th>Version</th></tr></thead><tbody><tr><td><p>RPA Recorder</p></td><td><p>6.6.0 and later</p></td></tr><tr><td><p>RPA Bot</p></td><td><p>1.0.0 and later</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Read Mail no longer saves attachments outside of the specified folder.</p></div></div></td><td><div><div><p>W-16942473</p></div></div></td></tr><tr><td><div><div><p>Saving mail attachments with invalid file names no longer causes an error. RPA Builder replaces the invalid characters and saves the file with the new name.</p></div></div></td><td><div><div><p>W-17201344</p></div></div></td></tr><tr><td><div><div><p>Read From Excel File no longer parses cell values incorrectly if the value starts with the <code>n</code> character.</p></div></div></td><td><div><div><p>W-17246126</p></div></div></td></tr><tr><td><div><div><p>Log files no longer show an incorrect display name when the Iterate Over Files action step executes.</p></div></div></td><td><div><div><p>W-17259672</p></div></div></td></tr><tr><td><div><div><p>The RPA Builder setup no longer fails to detect some Java editions during the installation process.</p></div></div></td><td><div><div><p>W-17339515</p></div></div></td></tr><tr><td><div><div><p>The AI OCR (screen-based) action step no longer shows an error message the first time you click <strong>OK</strong> in the wizard.</p></div></div></td><td><div><div><p>W-17395176</p></div></div></td></tr></tbody></table>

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
