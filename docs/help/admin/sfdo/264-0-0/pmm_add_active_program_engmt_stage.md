---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e5b03d8dedd91babe494c63f6c270c5b276e04a54961e87dc38d698f0ae1ce2
title: Add an Active Program Engagement Stage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/pmm_add_active_program_engmt_stage.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.pmm_add_active_program_engmt_stage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6da83689482f302bfb03d9ca03c291c2042c4dde6416d56b1bfe3ac8f699fabb
description: Set new or existing Stage values for Program Engagements as active for enhanced filtering in Product Management Module.
products:
  - Nonprofit
release: "264"
---
# Add an Active Program Engagement Stage

Set new or existing Stage values for Program Engagements as active for enhanced filtering in Product Management Module.

## Add an Active Program Engagement Stage

Setting stages as active allows you to filter to see only active Program Engagements. Set an existing Stage value as active or create a custom value and set the value as active.

1. To create a value, from the object management settings for Program Engagements, go to Fields & Relationships.
2. Create a value in the Stage picklist field. Learn more in [Add or Edit Picklist Values](https://help.salesforce.com/s/articleview?id=platform.updating_picklists.htm&type=5).
3. From Setup, in the Quick Find box, enter Custom, and then select **Custom Metadata Types**.
4. In the row for Bucketed Value, click **Manage Records**.
5. Click **New**.
6. Enter a label for the value. The Bucketed Value Name auto-populates.
7. For Bucket, select **Active**.
8. For Value, paste the API Name of the new picklist value.
9. Save your work.