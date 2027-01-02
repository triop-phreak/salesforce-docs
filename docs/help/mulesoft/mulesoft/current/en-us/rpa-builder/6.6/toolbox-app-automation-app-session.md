---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 250770222b82cdd47ebcde9a841f6270d162786c857f5fd9a0cd2bd683294230
title: App Session
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-app-automation-app-session.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-app-automation-app-session
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ecd541201ebc57c8915476f1766a5bfc2a389c0586717ef2f1a7058ada70cc12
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

# App Session

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The _App Session_ Action Step is, similar to the Excel Session, an inclusive element for all App
Automation Action Steps. These steps can only be placed within the App Session. All other Action
Steps can also be inserted in the App Session.

Please note that an App Session **cannot** be added to another App Session.

## Properties

- **Keep out mouse**

  The mouse stays in the position specified in the _Move mouse to_ property, to avoid triggering
  hover effects inadvertently.

- **Move mouse to**

  Specifies the position where to keep the mouse when _Keep out Mouse_ is active. All four corners
  are available.

- **Repeat keep mouse out**

  Repeats the _Keep out mouse_ property before every step in the App Session. Note here that some
  Action Steps move the mouse for execution (such as click element with _Left Click_).

## Inbound Variables

The _App Session_ does not have any inbound variables.

## Outbound Variables

The _App Session_ does not have any outbound variables.

## Wizard

**Start Recording**

Enables you to record a single App Session by using the full functionality of RPA Recorder within
RPA Builder. The button is only active if the App Session doesn’t contain any elements yet.

To record an App Session:

1.  Click **Start Recording** to open RPA Recorder. If you have another RPA Recorder instance in
    progress, you must end the other instance if you want to proceed.

    ![App Session Wizard](/mulesoft/current/en-us/rpa-builder/6.6/_images/app-session-wizard.png)

2.  Click **Start Recording** to capture all actions, such as mouse movements and keystrokes.

    ![Start recording](/mulesoft/current/en-us/rpa-builder/6.6/_images/rpa-recorder-start-recording.png)

3.  Use the [Recording Toolbar](https://docs.mulesoft.com/rpa-recorder/latest/user-interface) to pause or stop the
    recording, take a screenshot, or add Image—​based mouse clicks or comments. Additional App
    Sessions cannot be added.

4.  After you stop the recording, the documentation shows in the **Review Recording** dialogue.
    Click **Finish** to keep the recording and return to RPA Builder. Click **Re-record** to replace
    the current recording with a new one. Click **Discard Recording** to cancel the recording and
    return to RPA Builder.

    ![Review app session recording](/mulesoft/current/en-us/rpa-builder/6.6/_images/rpa-recorder-review-app-recording.png)

5.  Click **OK & generate** in RPA Builder to generate the appropriate Action Steps, which are added
    to the App Session automatically.
