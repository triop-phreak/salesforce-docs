---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f116d36e73dbe69a88e2e2bbbfaabaac75ebddc86fd5f241bc14870780b9b12
title: Inactive Sandbox Expiration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_sandbox_inactive_sandbox_expiration.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_sandbox_inactive_sandbox_expiration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 659fc3ea7293bab6628f8e57ee39370993f9bdf09597c9751d8af1ff5ae6aa6d
description: To better utilize capacity and support growth, we perform a routine cleanup of inactive sandboxes. A sandbox is considered inactive and eligible for deletion if it hasn’t been accessed for 180 days.
products:
  - Salesforce Platform
release: "264"
---
# Inactive Sandbox Expiration

To better utilize capacity and support growth, we perform a routine cleanup of inactive sandboxes. A sandbox is considered inactive and eligible for deletion if it hasn’t been accessed for 180 days.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note This change doesn’t terminate or change any of your sandbox subscriptions. If your sandbox is deleted due to inactivity, your subscription remains in effect, and you’re still able to create sandboxes.

We send consolidated email notifications once a month for inactive sandboxes at approximately 90, 120, and 150 days to users in the production org with the Manage Dev Sandboxes (Developer or Developer Pro only) or Manage Sandboxes (all sandbox types) permission. This email lists all inactive sandboxes per production org, and includes the sandbox org ID, sandbox name, sandbox username, and last login date.

After 180 days, a final email is sent to notify users that the sandbox has been deleted.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_important.png)

Important After the sandbox has been deleted, it can’t be recovered.

To continue using any existing sandbox, log in to the sandbox at least one time every 179 days. If your sandbox is deleted, the license is made available, and you can use this license to create sandboxes.

## How Do I Make Sure I Receive the Email Notifications?

- Make sure that you and any other teammates who want to be notified have the Manage Dev Sandboxes (Developer or Developer Pro only) or Manage Sandboxes (all sandbox types) permission in the production org.
- Make sure that Sandbox Expiration Email Opt Out is disabled in Setup for the production org.

## Suspend Inactive Sandbox Warning Emails

A Salesforce admin can decide to suspend warning email notifications for sandboxes that are about to expire created from a specific source org. However, inactive sandboxes will still be deleted according to the sandbox expiration policy, and users will receive a deletion confirmation email. You can view information for deleted sandboxes from the View Setup Audit Trail page.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_warning.png)

Warning This setting disables email notifications regarding inactive sandboxes for all users with the Manage Sandboxes or Manage Dev Sandboxes user permission in the production org.

- Log in to the production org for the sandboxes.
- From Setup, in the Quick Find box, enter Dev Hub, and then select **Dev Hub**.
- For Sandbox Expiration Email Opt Out, click the **Enabled** toggle to suspend inactive sandbox email notifications.