---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 310abdcb183e22f965edeebcf312487817e195da3d91bcee225a969a68059017
title: Capture Once-in-a-Lifetime Events with Unique Event Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_unique_event_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_unique_event_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b35dfb82ab5c92912afe3024610683f5b8b677db6e6f86e216cd04c8b63802c4
description: Some events occur only once in a lifetime, such as a birth. To prevent users from accidentally creating more than one event of such an event type, mark the event type unique.
products:
  - Manufacturing
release: "264"
---
# Capture Once-in-a-Lifetime Events with Unique Event Types

Some events occur only once in a lifetime, such as a birth. To prevent users from accidentally creating more than one event of such an event type, mark the event type unique.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_events_milestones_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and permissions for Events and Milestones. Then learn about how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-events_milestones-264-0-0-production-enus/52b2e90b-16ce-43e8-a8f0-d7cb9359110e/images/icon_warning.png)

Warning Person Life Events that are marked unique can still result in duplicate entries during bulk record operations. To avoid this issue, don’t perform concurrent data load operations that could insert duplicate Person Life Events.

1. From Setup, open **Object Manager**.
2. In the Quick Find box, enter Person Life Event, and then select **Person Life Event**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-events_milestones-264-0-0-production-enus/52b2e90b-16ce-43e8-a8f0-d7cb9359110e/images/icon_note.png)
    
    Note To mark milestone types unique, select **Business Milestone**.
3. Click **Fields & Relationships**, and then select **Event Type** or **Milestone Type**.
4. Under Event Type Picklist Values or Milestone Type Picklist Values, next to the value that you want to mark unique, click **Edit**, and select **Unique**.
5. Save your changes.