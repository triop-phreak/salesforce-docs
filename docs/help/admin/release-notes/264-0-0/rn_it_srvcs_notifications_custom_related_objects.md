---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77c7babc020d85f0de9b1fbfec6babc7d7662749da97465ba6446a9157349bd3
title: Extend Notifications to Custom Objects and Related Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_srvcs_notifications_custom_related_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_notifications_custom_related_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43510b299223222de354a6ba688a67668026071b201d1c755642b5787b8b2641
description: Keep your teams informed about changes to the records and relationships that matter to how they work. Send notifications for custom objects and not just a fixed set of standard objects, so activity on the objects your processes depend on no longer goes unnoticed. You can also notify on changes to related child records with triggers for when a parent record is updated, or a child record is associated or disassociated.
products:
  - Cross Cloud
release: "264"
---
# Extend Notifications to Custom Objects and Related Records

Keep your teams informed about changes to the records and relationships that matter to how they work. Send notifications for custom objects and not just a fixed set of standard objects, so activity on the objects your processes depend on no longer goes unnoticed. You can also notify on changes to related child records with triggers for when a parent record is updated, or a child record is associated or disassociated.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with the Multi-Channel Notification add-on license.

**Who:** To configure notifications, you need the Notifications Designer permission set.

**How:** From Setup, enter and select **Multi-channel Notifications**, and then click **New**. To notify on a custom object, publish it in Object Manager, and then select it in the Reference Object field. To notify on a related child record, set the Usage Type field to **Related Object**, and then select the related object.