---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a605e0d6896f20092c68f39b20f47c4da9b158217c2b30d38c3641474187cce1
title: Considerations for Using Public and Private Email Templates in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_templates_public_private_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_templates_public_private_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8d6b44c9b86cd00966db651c0eaa2685bbfcac89b0f8c12407ed5ae8bbc5779
description: Review these considerations before implementing private and public email templates.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Using Public and Private Email Templates in Lightning Experience

Review these considerations before implementing private and public email templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- Users who don’t own an email template don’t see email templates in their private folder in the Email Templates object home. They see public email templates only when choosing an email template in the Email or List Email composer.
- Users with the Modify All Data permission can create, read, edit, and delete public email templates and their own private templates.
- Users with the View All Data permission can’t modify email templates in other users' private folders. However, they can see the templates.
- When a user with the View All Data or Modify All Data permission inserts an email template into an email composer, they can access their own private templates, templates that have been shared with them, and public templates.
- Partner portal users can access public email templates only.
- Users must have Access Activities permissions in order to send emails.
- Customer Community and Customer Community Plus users can’t access email templates in Lightning Experience.
- Email templates used in cadences must be accessible to the sales rep. Store them in the public folder.