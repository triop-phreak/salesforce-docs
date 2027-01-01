---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4aa28fe2658844704b0d42a1b6be42c54e0f73194e632e2015df06cc0959c0fa
title: Add an Active Service Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/cm_add_active_service_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.cm_add_active_service_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55978ebe76f22af6c3df9f67aa9bec02cb41332ab6520cdf68ca5631b01c5acf
description: When you add Status values for Services, set the values as active for enhanced filtering.
products:
  - Nonprofit
release: "264"
---
# Add an Active Service Status

When you add Status values for Services, set the values as active for enhanced filtering.

## Add an Active Service Status

Setting statuses as active allows you to filter to see only active Services. Set an existing Status as active or create a custom value and set the value as active.

1. To create a value, from the object management settings for Services, go to Fields & Relationships.
2. Create a value in the Status picklist field. Learn more in [Add or Edit Picklist Values](https://help.salesforce.com/s/articleview?id=platform.updating_picklists.htm&type=5).
3. From Setup, in the Quick Find box, enter Custom, and then select **Custom Metadata Types**.
4. In the row for Bucketed Value, click **Manage Records**.
5. Click **New**.
6. Enter a label for the value. The Bucketed Value Name auto-populates.
7. For Bucket, select **Service Status: Active**.
8. For Value, paste the API Name of the new picklist value.
9. Save your work.