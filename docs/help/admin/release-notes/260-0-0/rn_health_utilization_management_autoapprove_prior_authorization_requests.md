---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a448586a4dd8c634599050bf65dd9fe537243eb378e4610f664bfdea6aa5aa53
title: Instantly Approve Non-Duplicate Prior Authorization Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_health_utilization_management_autoapprove_prior_authorization_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_health_utilization_management_autoapprove_prior_authorization_requests.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24033ec2962beb47378169e649f5c4b302be0d9af1936a790255a33ab4a6ebc2
description: Reduce manual review time for payers and accelerate prior authorization approvals by using the Automatically Approve Prior Authorization Requests flow. The flow uses an expression set to instantly approve eligible non-duplicate prior authorization requests, updates the claim status to Approved, and closes the associated case. Ensure faster service and improve satisfaction for members and providers by reducing administrative burdens.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Instantly Approve Non-Duplicate Prior Authorization Requests

Reduce manual review time for payers and accelerate prior authorization approvals by using the Automatically Approve Prior Authorization Requests flow. The flow uses an expression set to instantly approve eligible non-duplicate prior authorization requests, updates the claim status to Approved, and closes the associated case. Ensure faster service and improve satisfaction for members and providers by reducing administrative burdens.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Health Cloud.

**Who:** This feature is available to users with the Health Cloud Utilization Management, Omnistudio Admin, Omnistudio User, Rule Engine Runtime, and Rule Engine Designer permission sets.

**How:** From Setup, go to the Utilization Management Settings page, and turn on Automatic Approval of Prior Authorization Requests. Then, go to Flows and find the Automatically Approve Prior Authorization Requests flow. Clone and configure the flow as required and activate it.

#### See Also

- [_Salesforce Help_: Set Up Automatic Approval of Prior Authorization Requests](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_autoapprove_prior_auth_requests_setup.htm&language=en_US)