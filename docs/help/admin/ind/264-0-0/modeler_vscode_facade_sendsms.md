---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcbffc18989e9f5951bf2a89711fa7d1c12f65061f80f9fe32a3e36af4151f7c
title: sendSMS(dial, message)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_sendsms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_sendsms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ba8e1e1f95200dbc8b24c5dd01dec0fe3bb95ce5a43a6ba279d4e5af01b4118
description: Opens the SMS manager or the default SMS application on the device with the requested phone number and message to initiate sending an SMS directly from the CG Cloud offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# sendSMS(dial, message)

Opens the SMS manager or the default SMS application on the device with the requested phone number and message to initiate sending an SMS directly from the CG Cloud offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The PhoneGap plugins in the framework supports sending text messages (SMS). For text messages, the default SMS app is used. Only smart phones are supported since tablets don’t generally have phone functionality. This solution is purely hardware-based, so VoIP apps such as Skype are also not supported.

## Parameters

- `dial(string)`: The phone number to be dialed in respective format (number as in [Internet Engineering Task Force (IETF) Request for Comments (RFC) 3966](https://www.ietf.org/rfc/rfc3966.txt)).
- `message(string)`: The text message to be sent using the SMS protocol.

## Returns

No result. This is because the `PhoneGap` plugin can’t handle multiple calls caused by fast clicking. The function is thus defined as buffered.

## Sample Code

```

Facade.sendSMS("0496313035555", "Hello world!");
```

You can validate whether the same phone number in the app is used by the `sendSMS(dial, message)` method by clicking the SMS icon and checking the SMS Details dialog