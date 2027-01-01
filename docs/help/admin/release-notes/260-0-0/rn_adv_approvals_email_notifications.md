---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de6f315fe0b81da7655957541a61d2a295213a273f851c9973849f18f32aece5
title: Improve Approval Reviews with Custom Email Templates for Key Approval Paths
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_adv_approvals_email_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_adv_approvals_email_notifications.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b620bfbbefae337e0e5158f090f688ee843ef163bf711145476f6f76e354f8f
description: Give approval designers the ability to use Lightning or Visualforce email templates. Designers can associate these templates with specific approval steps or the entire workflow. They can configure these templates for up to 8 different notification reasons that are relevant to approval submitters and reviewers. Previously, the custom email templates configured within the approval workflow lacked advanced formatting capabilities and didn’t support custom submitter emails. Use the new templates to show complex record data in structured formats, such as tables and images, so that your approval reviewers have all the necessary context to act on the requests directly from their email.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Improve Approval Reviews with Custom Email Templates for Key Approval Paths

Give approval designers the ability to use Lightning or Visualforce email templates. Designers can associate these templates with specific approval steps or the entire workflow. They can configure these templates for up to 8 different notification reasons that are relevant to approval submitters and reviewers. Previously, the custom email templates configured within the approval workflow lacked advanced formatting capabilities and didn’t support custom submitter emails. Use the new templates to show complex record data in structured formats, such as tables and images, so that your approval reviewers have all the necessary context to act on the requests directly from their email.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth or Revenue Cloud Advanced license where Advanced Approvals is enabled.

**Who:** To create and update email templates, you need the relevant [email template permissions](https://help.salesforce.com/s/articleView?id=sales.email_templates_perms.htm&type=5&language=en_US). To create approval alert content definition records, you need the Approval Admin, Approval Designer, or the Modify All Data user permission.

**Why:** Approval designers can use the email templates to notify the approval reviewers about key updates, such as approval step assignment and auto-approval confirmation. Similarly, notify the approval submitters about updates such as the creation of their approval submission and the approval or rejection of their submission.