---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77e9478cd1fdf7d9e8d32ff94edead5e5044c97ef069f25ce2e75f5504886f29
title: Automatic Refresh of Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_cockpit_auto_refresh_content_card_container.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_auto_refresh_content_card_container.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b99e96597f9a54b6e492280383b5bfc02f4d72d89ca5d7624530a298b6cdd57
description: The auto refresh feature in Consumer Goods Cloud Mobile App Framework refreshes the content of a subscribed card container at specified intervals. You enable it using the onAutoReload card event in the card container. You can subscribe up to three cards.
products:
  - Consumer Goods
release: "264"
---
# Automatic Refresh of Card

The auto refresh feature in Consumer Goods Cloud Mobile App Framework refreshes the content of a subscribed card container at specified intervals. You enable it using the onAutoReload card event in the card container. You can subscribe up to three cards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Performance, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Define an interval from 5 to 3,600 seconds with the intervalInSeconds attribute. Auto refresh isn’t trigger if the interval isn’t in the defined range or isn’t an integer.

The onAutoReload event is triggered after the specified interval elapses. If a new onAutoReload event is triggered because of another event before the existing interval elapses, the timer is restarted. This action helps avoid unnecessary reloads.

If a card container subscribes to the onAutoReload event and the onDateChange event, the onDateChange event is ignored at run time.

## Sample Code

```
<CardContainer name="CardExampleAutoReload" loadPriority="2">
        <CardEventSubcription>
                 <CardEvent name="onAutoReload" intervalInSeconds="%IntervalValue%"/>
        </CardEventSubcription>
<!-- left out details for brevity -->
</CardContainer>
```