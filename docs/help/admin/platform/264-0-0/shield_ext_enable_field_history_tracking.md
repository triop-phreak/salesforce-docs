---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70dc5ec581d3e779518411b16e4b07478d364ae4154736b5ccde23af651535f8
title: Turn On Field History Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/shield_ext_enable_field_history_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.shield_ext_enable_field_history_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c93168918c14dfc56d3e2c60e2737380fbbce2d912f1c3a9d563df38938fbdbf
description: Field History Tracking helps ensure compliance, maintain data integrity, and enhance security by providing a detailed audit trail of changes to critical fields.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Turn On Field History Tracking

Field History Tracking helps ensure compliance, maintain data integrity, and enhance security by providing a detailed audit trail of changes to critical fields.

When high-risk fields, as defined on the Data Classification tab, are untracked, a red aura appears around the border of the field's check box. Additionally, an emoji is displayed next to the number of fields being tracked.

1. Click the drop-down arrow next to the desired object. If a Data Classification analysis has been complete, sensitive fields are highlighted.
2. Click the check box next to each field that requires change tracking.
3. Once complete, click "Update Policies" to save your selections.
    
    The selected fields are now tracked.