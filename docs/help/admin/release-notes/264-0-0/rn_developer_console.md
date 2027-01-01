---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 853939488c96043b5984530122af068e7e006b26022b6078021d9df3421fd07a
title: Developer Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_developer_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_developer_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c9f999fcba49fa6e493b568dac9ffac56155ac7cd8c060fef5a72e9a8aa3d1f
description: In Winter '27, The Developer Console option is not visible by default in Setup.
products:
  - Cross Cloud
release: "264"
---
# Developer Console

In Winter '27, The Developer Console option is not visible by default in Setup.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_important.png)

Important Developer Console is in maintenance mode and no new features are being added. Only security bugs of high severity are addressed.

To enable the Developer Console option in Setup, navigate to Setup, enter `Development` in the **Quick Find** box, and select **Web Console**. Switch the **Enable Developer Console** setting to Active. If Web Console is set to Inactive, Developer Console activates by default to restore standard setup buttons. If both environments are set to Active, both options remain available from the Setup menu. Refer to [Enable Web Console](https://developer.salesforce.com/docs/platform/webconsole/guide/enable-ide.html) for details.

**Note:** While Web Console offers enhanced functionality and an improved user experience, you can re-enable the legacy Developer Console at any time. If your workflow requires reverting to Developer Console, let us know why and submit your feedback through the [Web Console Feedback Repository](https://github.com/forcedotcom/web-console-feedback/issues) to help inform future platform improvements.