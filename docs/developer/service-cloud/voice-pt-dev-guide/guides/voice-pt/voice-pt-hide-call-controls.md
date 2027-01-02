---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08e9004653ad6822a7391cf713277cac3ecd6634622c3d1dc4c494ce150d3cfe
title: Hide Call Controls
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-hide-call-controls.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-hide-call-controls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afe730397e79f7ff429bb7337b8c5409d278c0a0ca538f0f91d53ada0c9a9ab0
products:
  - Service Cloud Voice
---

# Hide Call Controls

You can hide many of the call control buttons that appear to the rep in the Omni-Channel widget. These buttons can be hidden or shown for each call. By default, buttons are visible.

![Omni call controls](https://developer.salesforce.com/media/voice-pt-dev-guide/hide_call_controls.png)

These buttons can be hidden from view.

-   Mute
-   Record (or Recording)
-   Add Caller
-   Blind Transfer
-   Merge
-   Swap

The keypad is always displayed.

To hide a button, specify `false` for the show method in the `CallInfo` object. For instance, use `showAddCallerButton` to hide or show the add caller button. The `CallInfo` object is used by the `PhoneCall` object for methods such as `acceptCall`.

**See Also**  


-   [*Service Cloud Connector API Reference*](https://developer.salesforce.com/docs/service/service-connector-api/overview)

