---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30f09ec4d85f7138e323de4e9ed6fe9df20b9588a53c837470f61ec139c5fccc
title: Add or Remove Event or Milestone Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_deactivate_event_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_deactivate_event_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f69ca841f86868e1544bbe2cb0f874b93bacd88ed4ecdfb80cabbc2e00abd18
description: You can deactivate event types or milestone types that aren’t relevant.
products:
  - Manufacturing
release: "264"
---
# Add or Remove Event or Milestone Types

You can deactivate event types or milestone types that aren’t relevant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_events_milestones_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and permissions for Events and Milestones. Then learn about how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

1. From Setup, open **Object Manager**.
2. In the Quick Find box, enter Person Life Event, and then select **Person Life Event**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-events_milestones-264-0-0-production-enus/52b2e90b-16ce-43e8-a8f0-d7cb9359110e/images/icon_note.png)
    
    Note To deactivate milestone types, select **Business Milestone**.
3. Click **Fields & Relationships**, and then select **Event Type** or **Milestone Type**.
4. Under Event Type Picklist Values or Milestone Type Picklist Values, click **Deactivate** next to the value that you want to deactivate.
    
    To activate an inactive event type or milestone type, under Inactive Values, click **Activate** next to the value.
5. Save your changes.