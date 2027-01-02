---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce0ad221ca7830db06f6426595de9aa6831f03c44a68d272817244c861fdf6b7
title: Use Click-to-Dial for Transfers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-click-to-dial-transfer.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-click-to-dial-transfer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d31b0a84d9913d3589f7b3d51bd4ade9cb4e491cb778925acfab9a273cfb6cb5
products:
  - Service Cloud Voice
---

# Use Click-to-Dial for Transfers

Enable click-to-dial for phone numbers so that a rep can call or transfer to that number.

Phone numbers (using the [lightning:clickToDial](https://developer.salesforce.com/docs/component-library/bundle/lightning:clickToDial/documentation) Lightning component) are clickable when a rep isn’t on an active call. Clicking the phone number starts an outbound call. A rep can also transfer a call when a call is in progress and the phone number is clicked. Clicking a click-to-dial component transfers the call to the new phone.

When clicking a phone number, the rep is prompted with two options. The rep can either add the phone number to the call or use a blind transfer to transfer the call without context. To support a blind transfer, see [Perform a Blind Transfer](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-blind-transfer.md).

**note:** Phone numbers no longer support click-to-dial when the call ends or when a participant has already been added to the call.

