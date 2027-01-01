---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adb52a45652c72861bbde7879564e20c05259ad67619e046c89681c252653085
title: Streamline Permissions for Agentforce for Service on Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_email_streamline_permissions_for_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_email_streamline_permissions_for_agentforce.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2e9b2169da68e9eb3680ce2b5b5885edb1cdddc91b8abadd846c66e82f96a1e
description: The setup process for Agentforce for Service on Email is simpler now that the Customize Application permission requirement for the Automated Case User under Support Settings is removed. Your implementation is now more secure and easier to manage.
products:
  - Cross Cloud
release: "262"
---
# Streamline Permissions for Agentforce for Service on Email

The setup process for Agentforce for Service on Email is simpler now that the Customize Application permission requirement for the Automated Case User under Support Settings is removed. Your implementation is now more secure and easier to manage.

**Where:** This change applies to Service Email. [View required editions](https://help.salesforce.com/s/articleView?id=service.customizesupport_email_editions.htm&type=5&language=en_US).

**Why:** Previously, the Automated Case User required the Customize Application permission to enable Agentforce to process and respond to emails automatically. Eliminating this dependency aligns with security best practices and the principle of least privilege. You no longer need to grant broad administrative access to the system user responsible for automated email actions.

**How:** Review the Automated Case User profile or permission set to safely remove the Customize Application permission if it was granted only for Agentforce functionality.

From Setup, in the Quick Find box, enter Support Settings, and then select **Support Settings**. Identify the user listed as the Automated Case User. Remove the Customize Application permission from this user.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Make sure that the Automated Case User retains the necessary access to cases, emails, and any specific fields required for your service workflows.