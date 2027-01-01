---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecd991e19e2fa40fa52a32bbe10ed942f99d41bbf38e6c4486cda3c37184a71b
title: Saved OmniScript Guest User Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_saved_omniscript_guest_user_changes_28291.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_saved_omniscript_guest_user_changes_28291.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 820c45e3d687c13e8833d9deb3ae89ea96b7fbeb17aadc2aaaa7d0046a163dae
description: Saved OmniScripts are stored in Salesforce and have changes to support the guest user.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Saved OmniScript Guest User Changes

Saved OmniScripts are stored in Salesforce and have changes to support the guest user.

A guest user can save OmniScripts for later. But resuming the default, out-of-the-box functionality only works if the record was created by the guest user (not owned) and if the record is shared with the guest user.

Vlocity does not recommend this solution to resume an OmniScript because, if the records are shared with the guest user, then Guest User 1 can potentially resume the Guest User 2 OmniScript by using another record ID. Read the Guest User Enhancements Overview to better understand the problem.

Salesforce recommends that you create a custom LWC wrapper or a VisualForce Page that uses a search to retrieve only the saved OmniScripts that the guest user has access to.

Examples of custom searches include the following:

- Use an encrypted ID that was returned to the user during the save process.
- Generate a unique ID that is stored with the saved OmniScript and given to the guest user.
- Store the guest user's email address or mobile number, and send a one-time-code to that address or number before returning the saved OmniScript Data JSON to your custom page.