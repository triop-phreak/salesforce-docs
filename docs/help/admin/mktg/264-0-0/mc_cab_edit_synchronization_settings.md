---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13075be24f2a0cece5f1d866e4e6fd23bec2bad1cd44a927b65b310f6bc661eb
title: Edit Synchronization Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_cab_edit_synchronization_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_cab_edit_synchronization_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 802a8934d3911c5caad1db412dbddd7309c5a38ec4de601afeb74bf53d717886
description: Edit synchronization settings in Contact Builder for a previously configured data source. You can filter how often synchronization occurs and filter the record collection. Editing an already synchronized object causes a refresh for that object.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Edit Synchronization Settings

Edit synchronization settings in Contact Builder for a previously configured data source. You can filter how often synchronization occurs and filter the record collection. Editing an already synchronized object causes a refresh for that object.

When you modify the poll schedule, the new schedule begins after the next poll request. Changing the record collection filter initiates a refresh of all rows of the synchronized object to ensure only the rows meeting the new criteria synchronize.

1. Click **Data Sources**.
2. Click **Synchronized**.
3. Select a synchronized data source.
4. Select an entity to edit.
5. Click **Edit**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/images/icon_tip.png)
    
    Tip If you configure the synchronization to include **All records with** specific values, this synchronized field becomes required. To remove the required field, click **Edit** for Configure Synchronization and change the settings.
6. Select the collection of records to synchronize.
7. Select an interval of time for the poll schedule.
8. Save your changes.