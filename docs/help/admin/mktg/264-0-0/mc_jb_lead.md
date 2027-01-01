---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dfe9e3747f069e82b66ebdddeefad20ea874d6018cd59787ff8b52a7d94fc73
title: Lead
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_lead.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_lead.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd8851e4363937af7cd6165c06ae032adb1b8393cb41f684787746d9b6be80c9
description: Use the Lead activity to create or update a lead record in the Sales and Service Cloud for each contact that reaches the activity.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Lead

Use the Lead activity to create or update a lead record in the Sales and Service Cloud for each contact that reaches the activity.

This legacy activity appears in old journeys but is no longer available as an option for new journey activities. Use the Object activity, Campaign activity, or Convert Lead activity when creating journeys.

Use this activity to do the following:

- Create a lead record
- Update an existing lead record
- Update fields on a lead record with Marketing Cloud Engagement attribute values
- Choose when to update a lead record

1. Drag the lead activity from the canvas activities pane onto the canvas.
2. Hover over the lead activity icon on the canvas.
3. To rename the activity, click **Lead**.
4. Click **Configure**.
5. Choose **Create or Update**, **Create Only**, or **Update Only**.
    
    **Create or Update** directs Journey Builder to search the Sales and Service Cloud for an existing lead ID that matches the contact ID for the Engagement contact. If no match is found, Journey Builder searches based on the value you supply using the mapper on this page.
    
    1. Map the Engagement attribute field that contains an ID that can identify existing leads in the Sales and Service Cloud.
        
        If a Sales and Service Cloud account record isn’t found, a new record is created.
6. When choosing **Create Only**, set Assignment Rules to dictate who the lead is assigned to.
7. **Update Only** directs Journey Builder to search the Sales and Service Cloud for an existing lead ID that matches the contact ID for the contact. If no match is found, Journey Builder searches based on the value you supply using the mapper on this page.
    1. Map the Engagement attribute field that contains an ID that can identify existing leads in the Sales and Service Cloud.
        
        If a match still isn’t found, no lead is created or updated.
8. When choosing **Create or Update** or **Update Only**, scroll down to select an option for when more than one record matches the contact ID or key provided.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note **Create a new record** isn’t available when using **Update Only**.
9. With each option, set Assignment Rules to dictate whom the lead is assigned to.
10. Click **Next**.
11. To locate a specific attribute, click an attribute group.
    1. To view its path, hover over the name of the data extension.
12. Drag an Engagement attribute to the Sales and Service Cloud lead value it populates.
13. Select the type of lead field desired.
14. Use **Hide Defined Fields** to show only fields that haven’t been matched to an Engagement attribute.
15. Use **Set Fixed Values** when the same value is added to each Sales and Service Cloud lead record when this activity creates a lead.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_tip.png)
    
    Tip This mapping is visible when mapped fields are displayed-- by clicking **Map Fields**\-- as well.
16. Click **Next**.
17. Select all fields or, to set update options individually, select individual fields.
    1. Choose how to update the fields mapped on the previous step.
    2. Make a selection for each mapped field.
18. Click **Next**.
19. Click **Done**.