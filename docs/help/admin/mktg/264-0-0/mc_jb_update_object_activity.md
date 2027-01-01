---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7da91cf730c551172d50c246cd55b1f6b344afcb84a94261cb7588eab3bdd7b4
title: Update an Object Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_update_object_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_update_object_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 250178ae65be540fbd137bbbc20905906ca16c8893b267057a6422bac8f7b117
description: Use the Object activity in Journey Builder to update Sales and Service Cloud object records that are created or updated by the journey or included in journey data.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Update an Object Activity

Use the Object activity in Journey Builder to update Sales and Service Cloud object records that are created or updated by the journey or included in journey data.

1. Drag the Object activity onto the canvas and click **Configure**.
2. Select an object to update a record for in the journey.
3. Click **Find and Update**, or click **Simple Update** when journey data includes the object record you’re updating.
4. Choose the lookup field used to find the specified object.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_tip.png)
    
    Tip Use lookup fields only when journey data doesn’t include the object you want to update or if the journey's entry event creates or updates the object. The lookup field must correspond to a Marketing Cloud Engagement attribute value. If you use Simple Update, select the ID from Journey Event Data to identify the object record field.
5. Select an option for when multiple records are found or no records are identified.
6. Select an object record field to update with Engagement data.
7. Configure fields by selecting a Sales and Service Cloud field or Marketing Cloud Engagement attribute. Enter at least three letters to see a list of objects to select from or an 18-character ID to map the value manually. Some objects include options based on the type of field selected.
8. Save the value and repeat for each object field you want to populate.
9. If you don't want to use the default activity name, enter a new name.