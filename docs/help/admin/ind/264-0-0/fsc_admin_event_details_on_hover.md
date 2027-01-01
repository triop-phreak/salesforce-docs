---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83b20b54750e33f52d56e2571f8c343f49e2f6367ba454860053910901bb5491
title: Choose the Event or Milestone Details to Show on Hover
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_event_details_on_hover.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_event_details_on_hover.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2c972cfce3df42c8d2148db8216783addfeac83b4e4250d6a2333e6a213ed54
description: When you hover over an event or business milestone, an expanded lookup card displays the key fields from the event or milestone record. You can customize the associated compact layout and choose the fields that you want to show in the expanded lookup card.
products:
  - Manufacturing
release: "264"
---
# Choose the Event or Milestone Details to Show on Hover

When you hover over an event or business milestone, an expanded lookup card displays the key fields from the event or milestone record. You can customize the associated compact layout and choose the fields that you want to show in the expanded lookup card.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_events_milestones_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and permissions for Events and Milestones. Then learn about how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

1. From Setup, open **Object Manager**.
2. Click **Person Life Event** or **Business Milestone**, and select **Compact Layouts**.
3. Clone the System Default layout, or click **New** to create a compact layout.
4. Enter a label for the compact layout, and add the fields to include.
5. Sort the fields in the order that you want them displayed by clicking **Up** or **Down**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-events_milestones-264-0-0-production-enus/52b2e90b-16ce-43e8-a8f0-d7cb9359110e/images/icon_tip.png)
    
    Tip Put the object’s Name field first to provide users context when they hover over an event or milestone.
6. Save the layout.
7. Click **Compact Layout Assignment**, and then click **Edit Assignment**.
8. From the Primary Compact Layout list, select your compact layout.
9. Save your changes.