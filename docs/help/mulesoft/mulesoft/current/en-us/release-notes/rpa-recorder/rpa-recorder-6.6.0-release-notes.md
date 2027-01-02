---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a435f5d9690042b23f4fb900961e9fab54d97ab49f2d6332e7ff949a1bd2c9a9
title: RPA Recorder 6.6.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/rpa-recorder/rpa-recorder-6.6.0-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/rpa-recorder/rpa-recorder-6.6.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 018273fbbe129698e7e6bf0a11bb527b120676f6e876ad6e6b196c22ec2ce5d1
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# RPA Recorder 6.6.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

RPA Recorder enables you to record a business process for automation.

To take advantage of all new features, improvements, and bug fixes, ensure that you are using the
latest version of each RPA application.

## April 29, 2024

## What’s New

- You can now start RPA Recorder from RPA Builder via the Activity Workflow or by clicking the new
  **Record** option in the [Workbench Toolbar](https://docs.mulesoft.com/rpa-builder/latest/workbench-toolbar-overview).
  RPA Builder automatically generates the workflow or single App or Web session, and you no longer
  need to generate the workflow by uploading the recording to RPA Manager and then downloading it in
  RPA Builder.

- The documentation in the Process Recording Editor is redesigned to improve the appearance and
  readability.

- Layout and styling changes are made to the user interface of the Process Recording Editor.

- When starting RPA Recorder from RPA Manager, you can now install the latest RPA Recorder version
  from the RPA Recorder home page. An **Update Available** button shows on the home page when a new
  version is available.

- You can now use the ESC key on your keyboard to cancel or close dialogs and pop-up messages in RPA
  Recorder.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application</th><th>Version</th></tr></thead><tbody><tr><td><p>RPA Builder</p></td><td><p>6.6.0 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Audio and video no longer continues to play after closing your browser when recording a Web Task.</p></div></div></td><td><div><div><p>W-14965350</p></div></div></td></tr><tr><td><div><div><p>RPA Recorder no longer crashes after navigating to youtube.com when recording a Web Task.</p></div></div></td><td><div><div><p>W-14996105</p></div></div></td></tr><tr><td><div><div><p>The correct error message now shows when loading a debug file into the Process Recording Editor, informing you that the <code>jsonForBuilder</code> file format is not supported in the current mode.</p></div></div></td><td><div><div><p>W-15211454</p></div></div></td></tr><tr><td><div><div><p>HTML escape characters are now encoded in your recording’s documentation and displayed in plain text format.</p></div></div></td><td><div><div><p>W-15099313</p></div></div></td></tr><tr><td><div><div><p>Text that you copy during a Bot or Web Task recording is now truncated in your recording’s documentation.</p></div></div></td><td><div><div><p>W-15038064</p></div></div></td></tr><tr><td><div><div><p>The text in the <strong>Name</strong> field in the <strong>Add Activity</strong> dialog for a User Task now shows in your recording’s documentation.</p></div></div></td><td><div><div><p>W-15038454</p></div></div></td></tr><tr><td><div><div><p>Pressing Alt+Tab to focus the Notepad app when recording a Bot Task now selects Notepad as expected when you release the Alt key.</p></div></div></td><td><div><div><p>W-14607692</p></div></div></td></tr><tr><td><div><div><p>Highlighting and recording events now works as expected when recording a Web Task on salesforce.com as well as on subsequent websites you go to after going to salesforce.com.</p></div></div></td><td><div><div><p>W-14666842</p></div></div></td></tr></tbody></table>

### See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
