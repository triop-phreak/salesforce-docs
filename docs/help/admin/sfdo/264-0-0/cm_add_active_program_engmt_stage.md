---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbf8592233612c8aca70d30a247967944efa29a3762af0bc08fcc892ca8a9e5c
title: Add an Active Program Engagement Stage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/cm_add_active_program_engmt_stage.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.cm_add_active_program_engmt_stage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b1695924f1cdc6e40ca142895f92936d2276c3b2c3b72a8d850f409b8e89c1d
description: Set new or existing Stage values for Program Engagements as active for enhanced filtering in Nonprofit Cloud Case Management.
products:
  - Nonprofit
release: "264"
---
# Add an Active Program Engagement Stage

Set new or existing Stage values for Program Engagements as active for enhanced filtering in Nonprofit Cloud Case Management.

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