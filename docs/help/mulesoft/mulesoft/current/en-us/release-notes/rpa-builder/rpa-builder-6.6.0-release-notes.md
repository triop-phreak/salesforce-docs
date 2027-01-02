---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7c8c4a7012d57f8c77104012ed26bab305bd1dccb3354b5b1c711b108c7627e5
title: RPA Builder 6.6.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/rpa-builder/rpa-builder-6.6.0-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/rpa-builder/rpa-builder-6.6.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8a956ea923e8ccb5e0ba6c9e26ae6cdc98d47de9512899876783304ba826db8f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# RPA Builder 6.6.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

RPA Builder is the on-premises application that enables you to build automations by specifying the
action steps of the process.

To take advantage of all new features, improvements, and bug fixes, ensure that you are using the
latest version of each RPA application.

## April 29, 2024

## What’s New

- The new Submit Document to MuleSoft IDP action step enables you to send documents to IDP and
  process them with your published document actions.

- The new Retrieve Results from MuleSoft IDP action step enables you to retrieve the results of a
  document processed by IDP after using the Submit Document to MuleSoft IDP action step.

- The new Extract Pages From a PDF File action step enables you to extract, split, and merge PDF
  files.

- The new `ErrorOut` global variable enables you to capture error messages from action steps.

  You can select between overriding or appending error messages in the new **Error Handling** tab in
  the workflow initialization settings.

- The Read PDF File action step can now read forms and annotations.

- The Set Variable action step wizard now supports Pin variables.

- You can now specify a custom error message in the Force Error State action step.

- RPA Recorder is now integrated with RPA Builder, enabling you to start a recording from different
  sections:

  - From Web Session action steps by using the wizard’s **Start Recording** button.

  - From the App Session action step by using the wizard’s **Start Recording** button.

  - From the Workbench by using the **Record** button.

  - From the Workflow by using the **Record Into**, **Record Before**, and **Record After** context
    menu items.

- RPA Builder now includes new variable types as Activity Parameters: **Execution ID** and
  **Connected App Credentials**.

- RPA Builder now notifies you when a new version is available to download. You can download and
  install new versions from the **Help** option in the menu bar.

- The **Help** option in the menu bar now enables you to export log files, enable DEBUG level logs
  for RPA Builder and RPA Recorder, and select between appending or overwriting trace log files.

- The workflow script logfile in analysis packages now includes the current base path.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application</th><th>Version</th></tr></thead><tbody><tr><td><p>RPA Recorder</p></td><td><p>6.6.0 and later</p></td></tr><tr><td><p>RPA Bot</p></td><td><p>1.0.0 and later</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The BPMN Panel no longer shows empty when editing a Workflow in the Activity Library.</p></div></div></td><td><div><div><p>W-15606460</p></div></div></td></tr><tr><td><div><div><p>The JSONPath Expression Builder no longer shows empty values when editing and adding new filters.</p></div></div></td><td><div><div><p>W-15294418</p></div></div></td></tr><tr><td><div><div><p>Web Automation action steps no longer require manually scrolling to find and click buttons in forms.</p></div></div></td><td><div><div><p>W-15261043</p></div></div></td></tr><tr><td><div><div><p>RPA Builder no longer shows an incorrect error message when the login session expires.</p></div></div></td><td><div><div><p>W-15259497</p></div></div></td></tr><tr><td><div><div><p>Downloading a process with a missing Process Owner or Project Manager no longer causes an error.</p></div></div></td><td><div><div><p>W-14899347</p></div></div></td></tr><tr><td><div><div><p>The JSONPath Expression Builder no longer keeps filters from a file imported before when you import a new file.</p></div></div></td><td><div><div><p>W-14547303</p></div></div></td></tr><tr><td><div><div><p>The Check RegEx action step no longer logs the whole content of the output variable.</p></div></div></td><td><div><div><p>W-14454589</p></div></div></td></tr><tr><td><div><div><p>Run Results markings in the Workbench are no longer truncated</p></div></div></td><td><div><div><p>W-13902897</p></div></div></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Troubleshooting Microsoft Azure Setup](https://docs.mulesoft.com/rpa-builder/6.6/troubleshooting-azure-oauth-setup)

- [Known Issues](https://help.salesforce.com/s/issues)
