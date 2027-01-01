---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d44f2cedaa85adf406b336f5893fc76a1cd070350d0c3d730649aa98c844a97
title: Retention Policy Support with Triggered Sends
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_retention_policy_support_triggered.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_retention_policy_support_triggered.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7332b1c94c88fee05216f99aa6ff3dee1d05bf9fdc6da6bced98aeaf76ab44ee
description: If you use a TriggeredSendDataExtension in Email Studio with a triggered send, the data extension supports automatic data retention policies. When defining a triggered send with a data extension source, you specify how long to retain the data.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Retention Policy Support with Triggered Sends

If you use a TriggeredSendDataExtension in Email Studio with a triggered send, the data extension supports automatic data retention policies. When defining a triggered send with a data extension source, you specify how long to retain the data.

The default is 6 months. You may select a retention period ranging from one day to forever. The system deletes the data at the end of the retention period. Subscriber data is not removed by the data retention policy; only the data extension data is removed.

You may delete data from the data extension, and import the data back in using AMPscript