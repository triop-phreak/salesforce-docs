---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 644797a35a21d1afe5d067a7ce92f7a8b733d0ef826b2888f7f18358f09f91a0
title: App Automation
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-app-automation.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-app-automation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ea2b93a9efd7e3e08222c6404657660522988c0816b41defee64430522ad6031
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.6"
latest: false
---
---
product: RPA Builder
version: 6.6
---

# App Automation

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

App Automation lets you address elements directly through their XPaths. The appearance and
coordinates are not relevant, in contrast to the Mouse Action and Pattern Search Action Steps. The
advantage of this approach is that App Automation works even if the position or design of the target
application changes on the desktop.

In addition, App Automation makes it easier to create workflows, by recording clicks and keyboard
inputs to generate Action Steps automatically.

## Generating Action Steps

There are two ways to generate Action Steps automatically.

- **RPA Manager**

  During the design phase on RPA Manager, you can record a process with a sequence of clicks and
  keyboard inputs by using RPA Recorder, which is available for download in the RPA Manager UI (for
  more information, see [RPA Manager Overview](https://docs.mulesoft.com/rpa-manager/)).

  After you finish the recording, you can upload it to RPA Manager, together with the generated
  process, and move the process to the Build phase. You can then download and open the process in
  RPA Builder. All the recorded information for generating the Action Steps automatically is now
  available.

- **RPA Builder**

  If the _App Session_ does not contain any elements yet, use the wizard to start a local recording,
  which you can then use to generate App Automation Action Steps automatically. After you click
  **Start Recording** in the wizard of the App Session and complete the recording, click **Finish**.
  Click **OK & generate** in RPA Builder to generate the Action Steps, which are added to the App
  Session automatically.

## Example

The following example calls Microsoft Excel, opens a new Excel workbook, and inserts text in the
first row. The example shows the corresponding clicks and keyboard inputs, together with an example
of a filled wizard for a **Click App Element** Action Step:

![Example](/mulesoft/current/en-us/rpa-builder/6.6/_images/toolbox-app-automation-image1.png)

You can now edit the generated workflow, for example, adding additional Action Steps or renaming
existing ones.

The red highlighting in the wizard preview immediately shows you where the click was executed.

## Supported Applications

The following types of applications are supported:

- Win32

- Windows Forms

- WPF

- UWP

## Common Properties (App Automation)

The _App Automation_ Action Steps also contain the _common properties_ of the other Action Steps.
See [Common Properties](https://docs.mulesoft.com/rpa-builder/6.6/common-properties) for a description.

The following are properties common to all _App Automation_ Action Steps:

- **Identify Element**

  The wizard contains the _Identify Element_ button in all Action Steps of the App Automation. This
  button sets the wizard to _a Capture Mode,_ which lets you hover the mouse over a certain element
  and capture it by pressing _F2_.

  When you hover the mouse over an element and press _F2_, the following happens:

  - A frame is drawn around the element.

  - The Element XPath and Window Title are filled with the values of the selected element.

  - The preview shows a screen shot with the selected element. The element is marked with red
    crosshairs.

  - If the selected element does not match the Action Step, a warning is displayed below the
    preview. This is the case, for example, if an element that does not support text entry is
    selected in a _Set Text to App Element_ Action Step. In this case, the frame is displayed in red
    instead of green.

- **Element _XPath_**

  XPath is short for XML path language and is used to identify and address elements. Use the
  _Identify Element_ to read the XPath or specify it manually.

- **Window Title**

  The name of the window to use.

- **Use Regular Expression (Regex)**

  When you select this option, the Window Title is interpreted as a Regex expression.

- **Preview**

  You see a preview of the selected element here. It only appears if the element was selected using
  _Identify Element_ or the if Action Step was generated automatically.
