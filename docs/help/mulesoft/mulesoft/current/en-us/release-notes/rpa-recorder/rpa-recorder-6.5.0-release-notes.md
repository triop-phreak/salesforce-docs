---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1ff3247fea9a07386e3802ac40633c6712d8b9519aedb0427f26e97ed35d68a2
title: RPA Recorder 6.5.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/rpa-recorder/rpa-recorder-6.5.0-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/rpa-recorder/rpa-recorder-6.5.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 78f5c440e0c830e5d1442a15a6f59cbd55511e9606554023152a1f35ff17139d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# RPA Recorder 6.5.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

RPA Recorder enables you to record a business process for automation.

To take advantage of all new features, improvements, and bug fixes, ensure that you are using the
latest version of each RPA application.

## November 28, 2023

## What’s New

- The **Retake** option is now shown as a button in a dropdown. Using the **Retake** option, you can
  delay the screen freeze for capturing image-based mouse clicks. This assists with preparing
  collapsible menus and hidden elements before the screen capture freezes. User and mouse actions
  are not recorded during the delay.

- You can now set the initial screen freeze delay directly from the image-based mouse clicks
  toolbar.

- When recording a Web Task, the selected area now has a red border.

- RPA Recorder now always generates an `RPARecorder` subfolder during installation.

- RPA Recorder now uses TLSv1.3 by default, and HTTP is now disabled for all API requests.

- When recording in Notepad++, long window titles and name attributes are now truncated in the
  Documentation section of the RPA Recording Editor.

- The Settings UI and Log files panels are updated, as well as the Manual Activity and Comment
  dialogs.

## Other Important Changes

- The attribute selection panel is no longer enabled and cannot be expanded or collapsed when
  recording image-based mouse clicks in a Web Task. After the image-based mouse clicks recording is
  finished, the panel can be opened.

- Upon completion of recording image-based mouse clicks for a Web or Bot Task, a message now appears
  to indicate recording has been resumed.

- When recording image-based mouse clicks in a Web Task, the browser window cannot be minimized, and
  the address bar and buttons are no longer enabled in the browser window.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application</th><th>Version</th></tr></thead><tbody><tr><td><p>RPA Builder</p></td><td><p>6.4.0 and later</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Restarting image-based mouse clicks after cancelling the Scaling Warning dialog no longer leads to multiple toolbars.</p></div></div></td><td><div><div><p>W-13941631</p></div></div></td></tr><tr><td><div><div><p>When selecting the capture area on a Web Task while capturing image-based mouse clicks, the <code>Selected area cannot be null</code> error no longer occurs.</p></div></div></td><td><div><div><p>W-13966122</p></div></div></td></tr><tr><td><div><div><p>The <code>Screen capture is null</code> error no longer occurs when closing the Display Settings Warning dialog.</p></div></div></td><td><div><div><p>W-13980627</p></div></div></td></tr><tr><td><div><div><p>When capturing image-based mouse clicks during Web Task recording, clicks on menu items in dropdowns are now recorded.</p></div></div></td><td><div><div><p>W-14043830</p></div></div></td></tr><tr><td><div><div><p>When capturing image-based mouse clicks during Web Task recording, the browser window now freezes properly when selecting a dropdown menu.</p></div></div></td><td><div><div><p>W-14036847</p></div></div></td></tr><tr><td><div><div><p>When capturing image-based mouse clicks, pressing <em>Alt+F4</em> in the capture image step no longer leads to an error.</p></div></div></td><td><div><div><p>W-14025390</p></div></div></td></tr><tr><td><div><div><p>When capturing image-based mouse clicks, the elapsed time now matches the specified delay time.</p></div></div></td><td><div><div><p>W-14007202</p></div></div></td></tr><tr><td><div><div><p>Changing the scaling when capturing image-based mouse clicks is now recognized.</p></div></div></td><td><div><div><p>W-13778082</p></div></div></td></tr><tr><td><div><div><p>RPA Recorder no longer fails to load the BPMN from RPA Manager when the width or height values are not a whole number.</p></div></div></td><td><div><div><p>W-13957382</p></div></div></td></tr><tr><td><div><div><p>RPA Recorder no longer crashes when attempting to open a web page that has an invalid URL containing two periods. Instead, a <code>Page is not available</code> error message displays.</p></div></div></td><td><div><div><p>W-13990958</p></div></div></td></tr><tr><td><div><div><p>When recording a hover event for a Bot Task, the active window is now recorded.</p></div></div></td><td><div><div><p>W-12752823</p></div></div></td></tr><tr><td><div><div><p>When opening a recorded BPMN in Notepad++ in a Bot Task, HTML is now being escaped in documentation properly and only the events from the recording are documented.</p></div></div></td><td><div><div><p>W-14292760</p></div></div></td></tr><tr><td><div><div><p>An error message now appears when a BPMN fails to download.</p></div></div></td><td><div><div><p>W-14128004</p></div></div></td></tr><tr><td><div><div><p>Improved the content of the error message that displays when a BPMN fails to upload.</p></div></div></td><td><div><div><p>W-12708752</p></div></div></td></tr><tr><td><div><div><p>The BPMN is now positioned correctly when searching for an activity name in the main RPA Recorder window.</p></div></div></td><td><div><div><p>W-14160638</p></div></div></td></tr><tr><td><div><div><p>The BPMN now loads successfully after conducting a search of the BPMN in the main RPA Recorder window.</p></div></div></td><td><div><div><p>W-14283085</p></div></div></td></tr><tr><td><div><div><p>Clearing the cache while recording a Web Task now works properly.</p></div></div></td><td><div><div><p>W-14258875</p></div></div></td></tr><tr><td><div><div><p>The <code>Page is not available</code> error now displays when navigating back and forward in a browser while recording a Web Task.</p></div></div></td><td><div><div><p>W-12481508</p></div></div></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
