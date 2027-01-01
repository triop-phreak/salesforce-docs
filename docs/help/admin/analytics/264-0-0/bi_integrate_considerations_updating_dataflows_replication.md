---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 175dc65cf08f8c772e3602d085bf245a0d525bd11739996df1346aabca3e0bcd
title: Considerations When Creating or Updating Dataflows with Data Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_considerations_updating_dataflows_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_considerations_updating_dataflows_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9e9c9b0cd2b42595f8e48736c00821ca361b741c40d5550c59d19ba694abe1d
description: Keep these behaviors in mind when creating or updating a dataflow with Data Sync enabled. Data Sync is enabled by default if you turned on CRM Analytics after the Winter ’20 release.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Considerations When Creating or Updating Dataflows with Data Sync

Keep these behaviors in mind when creating or updating a dataflow with Data Sync enabled. Data Sync is enabled by default if you turned on CRM Analytics after the Winter ’20 release.

- When you upload a dataflow definition file or update a dataflow in the dataflow editor, CRM Analytics validates the definition file or dataflow. If you see errors displayed, correct them, and upload the file or update the dataflow again.
- Dataflow definition file uploads can take longer because CRM Analytics is validating the file and using the sfdcDigest nodes to define sync settings.
- When you remove an object’s sfdcDigest node from the definition file, sync is not disabled for that object. If necessary, disconnect the object from sync on the Connect tab of the data manager.
- When you remove a field from an sfdcDigest node, the field is still included for sync. If necessary, exclude the field in the objects sync settings.
- When you add a field in an sfdcDigest node, the field is included for data sync and a sync is triggered for the object when the dataflow next runs.
- When you unschedule the dataflow, CRM Analytics does not disconnect the Salesforce objects and fields from sync.