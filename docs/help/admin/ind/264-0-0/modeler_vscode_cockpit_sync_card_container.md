---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4eaa4572889133b8704677b5b7742fcf639a4aa640992597677c409be4a7f08
title: Sync Card Container
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_cockpit_sync_card_container.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_sync_card_container.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35b7c5e93f324dfd86cdc64b1eaa15f2e2f412de2c57736da6bcf7c050cf1b8b
description: Use the SyncCardContainer control to initiate the synchronization process manually from within the cockpit without navigating to the dashboard.
products:
  - Consumer Goods
release: "264"
---
# Sync Card Container

Use the SyncCardContainer control to initiate the synchronization process manually from within the cockpit without navigating to the dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Performance, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The card area in the cockpit supports the SyncCardContainer control. The SyncCardContainer control supports these child elements.

- ActionBar
- Bindings
- CardEventSubscription
- Events
- LinkBar
- VisibilityRoles

The SyncCardContainer control supports only ButtonPressedEvent.

Sample code for SyncCardContainer

```
<SyncCardContainer name="SystemSyncCard">
    <Bindings>
        <Resource target="Title" type="Label" id="SyncStatusCardTitle" defaultLabel="Sync status" />
    </Bindings>
        <VisibilityRoles allRoles="true" />
</SyncCardContainer>
```