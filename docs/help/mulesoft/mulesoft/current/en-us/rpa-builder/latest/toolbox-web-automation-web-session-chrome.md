---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 98ce59db36dd04ff54043e8b5ee0cafe776c913ac3e46352c1bed9d8cdbdae0d
title: Web Session (Chrome)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-web-automation-web-session-chrome.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-web-automation-web-session-chrome
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 420c135a6915808e47d3f48cc135a72bb492bd321dadd72bc63f65ffa205f0f1
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.7"
latest: true
---
---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Web Session (Chrome)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use a _Web Session_ to open and close the browser window in which all the _Web Automation_ elements
contained therein interact.

The _web session ID_ enables you to reuse a session that has already started in a different web
session.

## Properties

**Browser Settings**

- **Browser mismatch**

  Specifies if the execution aborts when there is a browser mismatch or if it shows a warning.

- **Hide Command Prompt**

  Hides the web driver’s command prompt (default). Can be displayed again for diagnostic purposes.

- **Initial URL**

  The URL that the web session launches when it starts. Default: `about: blank`.

- **Keep out mouse**

  When selected, at the start of the _Web session_ the mouse moves to the corner defined in the
  _Move mouse to_ property. This feature enables you to avoid triggering hover effects on a website
  accidentally.

- **Move mouse to**

  Defines where the mouse pointer moves to if _Keep out mouse_ is enabled.

- **Repeat keep out mouse**

  When selected, the mouse moves to the corner defined in the _Move mouse to_ property before each
  step within the _Web Session_. This feature enables you to avoid triggering hover effects on a
  website accidentally.

- **Script Timeout \[sec\]**

  Maximum waiting time in seconds before the internal scripting of the web driver aborts. Do not
  change this value unless MuleSoft Support advises you to do so.

- **Start maximized**

  Decide wether the browser window starts maximized.

- **Webdriver Retries**

  Number of retries to establish a successful web driver connection.

- **Webdriver Timeout \[sec\]**

  After the assigned time, the web session aborts a Webdriver command.

**Browser Specific Settings**

- **Additional Chrome Arguments**

  Define command-line parameters for _Google Chrome_.

  Use `;` as a delimiter when specifying more than one parameter. By default, _disable-translate_ is
  set, which disables the automatic translation bar feature of _Google Chrome_ because it may hinder
  _Workflow_ execution.

- **Alternative User Agent String**

  Override the default User Agent string for the browser.

- **Disable Unpacked Extensions support**

  Select this option to prevent the use of unpacked extensions in the browser. The communication
  between Webdriver and the browser is restricted as a result. This usually does not have any effect
  on the Webdriver functions RPA uses.

- **Pageload Strategy**

  - **Default**: Not specified.

  - **Normal**: Waits until the pages finish loading and _Ready State_ is _Complete_.

  - **Eager**: Waits until pages finish loading and _Ready State_ is either _Interactive_ or
    _Complete._

  - **None**: Doesn’t wait until pages finish loading, returns immediately.

- **Verbose Logging**

  Enables verbose logging for the WebDriver.

## Inbound Variables

- **Additional Chrome arguments**

- **Alternative User Agent String**

- **Web Session ID**

- **Initial URL**

## Outbound Variables

This action step has no outbound variables.

## Wizard

The Web Session Wizard contains the **Start Recording**, **Reuse Web Session**, **General
Settings**, and **Browser Specific Settings** sections.

### Start Recording

Enables you to record a single web session by using the full functionality of RPA Recorder within
RPA Builder. The button is only active if the web session doesn’t contain any elements yet.

To record a web session:

1.  Click **Start Recording** to open RPA Recorder. If you have another RPA Recorder instance in
    progress, you must end the other instance if you want to proceed.

    ![Web Session (Chrome) Wizard](/mulesoft/current/en-us/rpa-builder/latest/_images/web-session-chrome-wizard.png)

2.  Click **Start Recording** to capture all actions.

3.  Use the [Recording Toolbar](https://docs.mulesoft.com/rpa-recorder/latest/user-interface) to pause or stop the
    recording, take a screenshot, or add Image—​based mouse clicks or comments. Additional web
    sessions cannot be added.

4.  After you stop the recording, the documentation shows in the **Review Recording** dialogue.
    Click **Finish** to keep the recording and return to RPA Builder. Click **Re-record** to replace
    the current recording with a new one. Click **Discard Recording** to cancel the recording and
    return to RPA Builder.

    ![Review web session recording](/mulesoft/current/en-us/rpa-builder/latest/_images/rpa-recorder-review-web-recording.png)

5.  Click **OK & generate** in RPA Builder to generate the appropriate action steps, which are added
    to the web session automatically.

### Reuse Web Session

![50%](/mulesoft/current/en-us/rpa-builder/latest/_images/toolbox-variable-web-automation-web-session-images/image1.png)

The **Reuse Web Session** section defines which web session to reuse. To reuse a web session, use
the **web session ID** that you previously saved in the workflow-based variables.

![75%](/mulesoft/current/en-us/rpa-builder/latest/_images/toolbox-variable-web-automation-web-session-images/image2.png)

You can define a name and a description and then RPA Builder assigns a value automatically. Once you
have created the web session ID, you can link it with the session using the drop-down in the Web
Session Wizard.

![50%](/mulesoft/current/en-us/rpa-builder/latest/_images/toolbox-variable-web-automation-web-session-images/image3.png)

In the script Run Results, you see whether a new web session was created or a web session ID was
used, and in the latter case, which one.

If you use a web session ID that was created with the web session type Firefox, for example, but is
to be continued with a different web session type, such as a Chrome session, RPA Builder shows a
warning. You can change this response with the **Browser Mismatch** option. There are two options
for this scenario:

- **Warning** (default)

  The Workflow Run is assigned a warning, but continues running. In this case, the original web
  session browser is used automatically.

- **Error**

  The Workflow Run ends in an error.

Define the standard response of the browser and the execution in the **General Settings** section.

### General Settings

![50%](/mulesoft/current/en-us/rpa-builder/latest/_images/toolbox-variable-web-automation-web-session-general-settings.png)

- **Initial URL**

  Specifies the initial URL of the web page you want to call.

  If another web session that was created with the same web session ID is opened, the initial URL
  from that session is ignored.

- **Open Browser Wizard when done**

  If this option is enabled, the Browser Wizard opens when the Web Session Wizard is closed.

- **Keep out mouse, move it to**

  Use this option to define where you want the mouse to move to. This prevents the mouse from
  covering certain buttons or texts.

  ![50%](/mulesoft/current/en-us/rpa-builder/latest/_images/toolbox-variable-web-automation-web-session-images/image4.png)

  You can also define whether or not you want to execute this action after every action step.

### Browser Specific Settings

![60%](/mulesoft/current/en-us/rpa-builder/latest/_images/toolbox-variable-web-automation-web-session-images/image8.png)

You can specify a user data profile as an argument in the **Additional arguments** field to start
the web session using said profile, for example:
`--user-data-dir=c:\Users\<userName>\AppData\Local\Google\Chrome\User Data`.

See [Browser Specific Settings](#browser-specific-settings) for a definition of these fields.

## Activity Workflow Overlapping Web Session

You can use web sessions across workflows within a business process. For example, you can open a web
session in an initial workflow, perform a web login there, and then process this workflow in a
different, independent workflow.

The web session ID lets you use the session globally within the workflow. To pass the web session on
to another workflow within a business process, the web session ID must be defined as an activity
parameter (and not as a workflow-based variable).

To do this, proceed as follows:

1.  Create a web session ID in the activity parameter.

2.  Link the web session ID with the workflow.

    You will find the web session ID in the _Activity Parameters_ action step, which you placed in
    the Workflow Initialization Block beforehand.

3.  Link the web session ID in the corresponding web session.

4.  Optionally, ff you want the web session to be closed at a later point in the workflow, use the
    _Close Web Session_ action step.

## Closing a Web Session

There are three different variants for closing a web session:

- The closing of the browser is already contained in the web session

  In this case, the session is closed automatically when session execution is complete. This only
  applies if the web session is **not** linked with a web session ID.

- The browser is not closed until the end of the workflow

  If the web session block is linked with a web session ID, the browser remains open. This only
  applies if the web session was linked using a workflow-based variable. If it is linked with an
  activity parameter, in contrast, the web session remains active – that is, the browser remains
  open – and can be used further

- The browsers is closed by using the _Close Web Session_ action step

  The action step _Close Web Session_ gives you the additional option of closing the session at a
  specific point in the Workflow.

## See Also

- [Using the Web Browser Wizard](https://docs.mulesoft.com/rpa-builder/latest/toolbox-web-automation-using-the-browser-wizard)

- [Common Properties (Web Automation)](https://docs.mulesoft.com/rpa-builder/latest/toolbox-web-automation-common-properties-web-automation)
