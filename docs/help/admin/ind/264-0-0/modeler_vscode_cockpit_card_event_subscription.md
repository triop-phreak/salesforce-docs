---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8990ba254a6c0e9bf4734210ed8425e34f1fee59511ba672e40c3ad7c8b9acc
title: CardEventSubscription Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_cockpit_card_event_subscription.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_card_event_subscription.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90b1c6d508158661823ca9597e4d6859d282ed6546d121c2204dc4bd5e9a6020
description: The CardEventSubscription control facilitates a card to subscribe to an event, such as the onDateChange event, which refreshes the card data automatically when data changes.
products:
  - Consumer Goods
release: "264"
---
# CardEventSubscription Control

The CardEventSubscription control facilitates a card to subscribe to an event, such as the onDateChange event, which refreshes the card data automatically when data changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Personal, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The CardEventSubscription is an optional node in the CardContainer control and supports a single child node, CardEvent. CardEvent has two attributes: interval and name. The attributes support text-type data.

## Sample Code for CardEventSubscription

```
<CardContainer name="CardRefOne">
    <CardEventSubcription>
        <CardEvent name="onDateChange"/>
    </CardEventSubcription>
<!-- details left out for brevity -->
</CardContainer>
```