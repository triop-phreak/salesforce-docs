---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5ec783d8e5d7e289b17551f2d9718ccddea9bd892117332c0584e668381fa24
title: Changed Aura Component Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_aura_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_aura_events.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb52bb39fabddaceb2d34c06fe422d711d9db585304f9109db606677fd3d5fe9
description: The following event has changes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Changed Aura Component Events

The following event has changes.

lightning:omniChannelStatusChanged

This event attribute is new.

- `reason`—The reason for the Omni-Channel user’s status change. Possible values are `OmniToolkitStatusChange`, `OmniPushTimeout`, `OmniDeclineWork`, `OmniManualStatusChange`, `OmniSupervisorStatusChange`, and `OmniLoginStatusChange`.