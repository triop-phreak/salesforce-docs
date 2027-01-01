---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da9b7b5cd6f533deee486fcda37800d6db60e80ef054f83558205a5043166987
title: startPhoneCall(dial)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_startphonecall.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_startphonecall.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a1a2eca573950333fb63e6c1e1582980c142a4b1ba42ed17a0392a042524bed
description: Opens the phone dialer application on the device with the requested phone number to initiate a phone call directly from the Consumer Goods Cloud offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# startPhoneCall(dial)

Opens the phone dialer application on the device with the requested phone number to initiate a phone call directly from the Consumer Goods Cloud offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Phone calls are supported by the framework by means of PhoneGap plugins. For phone calls, the device hardware is used. Only smartphones are supported since tablets don’t generally have phone functionality. Furthermore, this solution is purely hardware-based, so VoIP apps such as Skype are also not supported.

## Parameters

- `dial (String)`: The phone number to be dialed in respective format (number as in [Internet Engineering Task Force (IETF) Request for Comments (RFC) 3966](https://www.ietf.org/rfc/rfc3966.txt)).

## Returns

`result (promise)`: The API returns a promise.

## Sample Code

```

Facade.startPhoneCall("0496313035555");
Facade.startPhoneCall("+1-201-555-0111").then(
function(ret) { },
function (err) { }
```

You can click the Call icon and checking the Phone Call Details dialog to validate whether the same phone number you see on the app is used by the `startPhoneCall(dial)` method.