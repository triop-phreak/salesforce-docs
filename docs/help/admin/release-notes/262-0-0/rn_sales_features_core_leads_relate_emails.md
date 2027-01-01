---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d0002279f6558cf9256b461321b9ed8d230e625fb8d53b130120149ab7a24ef
title: Keep Email Conversations Connected When You Convert Leads to Contacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sales_features_core_leads_relate_emails.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_features_core_leads_relate_emails.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5ca383e029786a0d73d8078b36019b1a5b12d45e002efda575c8b1a7f6ba084
description: Turn on a setting so that when your reps convert a lead to a contact, Salesforce relates the lead's emails to the new contact. Your reps keep the full, threaded conversation history, continuous and duplicate-free, so they retain context and the customer relationship continues without interruption.
products:
  - Cross Cloud
release: "262"
---
# Keep Email Conversations Connected When You Convert Leads to Contacts

Turn on a setting so that when your reps convert a lead to a contact, Salesforce relates the lead's emails to the new contact. Your reps keep the full, threaded conversation history, continuous and duplicate-free, so they retain context and the customer relationship continues without interruption.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Starter, Essentials, Group, Professional, Enterprise, Performance, Unlimited, Pro Suite, and Developer editions with Sales.

**When:** This setting is available on a rolling basis starting in late July 2026.

**How:** From Setup, in the Quick Find box, enter Lead Settings. Then, select **Lead Settings** and click **Edit**. Select **Relate Emails to Contacts Upon Lead Conversion** to turn on the setting. If you use customized workflows, validations, or triggers, test the setting to make sure it's compatible with your automations.

![The Lead Settings setup page showing the Relate Emails to Contacts Upon Lead Conversion option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/sales/lead_settings_relate_email_to_contacts.png)

#### See Also

- [_Salesforce Help:_ Define Default Settings for Lead Creation](https://help.salesforce.com/s/articleView?id=sales.customize_leadsettings.htm&language=en_US)