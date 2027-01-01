---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4952244733e4a2c08e7c163a666819939bdd49c0a9bd63d64d0ece90fef22e41
title: Momentum Capture Is Now Compatible with Einstein Activity Capture for User-Authorized Connected Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_productivity_mci_momentum_eac_together.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_mci_momentum_eac_together.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 447fbca95b64d0c7b97753defc9f667c71fbe777080d472e6d76a1d28c79843f
description: Run Momentum Capture and Einstein Activity Capture in the same org, and move a group of users to Momentum while others stay on Einstein Activity Capture. Momentum users automatically capture video calls along with calendar events and email. They also have access to conversation data analysis and insight features, including Executive Briefs, Call Coaching, and Smart Clips. Einstein Activity Capture users keep syncing contacts, events, and email without interruption. Previously, Momentum couldn't operate in an org with Einstein Activity Capture enabled.
products:
  - Cross Cloud
release: "264"
---
# Momentum Capture Is Now Compatible with Einstein Activity Capture for User-Authorized Connected Orgs

Run Momentum Capture and Einstein Activity Capture in the same org, and move a group of users to Momentum while others stay on Einstein Activity Capture. Momentum users automatically capture video calls along with calendar events and email. They also have access to conversation data analysis and insight features, including Executive Briefs, Call Coaching, and Smart Clips. Einstein Activity Capture users keep syncing contacts, events, and email without interruption. Previously, Momentum couldn't operate in an org with Einstein Activity Capture enabled.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with the Agentforce for Sales add-on, and in Agentforce 1 Sales Edition.

**When:** This change is available as a staggered release in sandbox orgs starting in late December 2026. It’s available as a staggered release in production orgs starting in January 2027.

**Who:** Momentum Capture is available with Einstein Activity Capture connected to Microsoft 365 or Google Workspace through user authorization. Momentum Capture isn’t available concurrently with Einstein Activity Capture connected to Microsoft or Google through global authorization. Momentum Capture is available to users with a standard or premium Momentum Conversation Capture and Intelligence permission set.

**How:** Before you transition from Einstein Activity Capture to Momentum, review the documentation to make sure you understand how they’re different. To enable Momentum, from Setup, in the Quick Find box, enter Momentum and select **Momentum Settings**. Complete the prerequisites, confirming that you have reviewed the differences between Momentum and Einstein Activity Capture. Turn on Momentum. Then, assign users a Momentum permission set, customize your data capture settings, and add users to a configuration.

![Confirm that you understand the differences between Momentum and Einstein Activity Capture before you turn on Momentum.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/rn_sales_productivity_mci_momentum_eac_together.png)

Tell users who move to Momentum what changes for them. When you move a user from Einstein Activity Capture to Momentum, their email and calendar data stops syncing until they reconnect their Microsoft or Google account to Salesforce. Ask users to reconnect as soon as possible to minimize data capture gaps.

#### See Also

- [_Salesforce Help:_ Understand the Differences Between Einstein Activity Capture and Momentum Capture](https://help.salesforce.com/s/articleView?id=sales.mci_whats_different_from_eac.htm&language=en_US)
- [_Salesforce Help:_ Set Up and Manage Momentum Capture for Your Team](https://help.salesforce.com/s/articleView?id=sales.mci_setup_parent.htm&language=en_US)