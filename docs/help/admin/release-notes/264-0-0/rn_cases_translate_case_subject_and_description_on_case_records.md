---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd2b1ea47408b3f5a9f4d10df47b81f0693127c717817062bca897ff5def418e
title: Translate Case Subject and Description Fields Directly on Case Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cases_translate_case_subject_and_description_on_case_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cases_translate_case_subject_and_description_on_case_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d67e095445e84323569a3c04cdbd89881d1387918a699bb5dc38ae75d234d1fe
description: Translate case subject and case description on the case record so support reps can read incoming cases in their language without leaving the page. When the case language differs from the language in the rep’s user settings, the rep selects Translate in the highlight panel and switches between translated and original text. Built-in translation keeps case data in Salesforce and can shorten case handling time.
products:
  - Cross Cloud
release: "264"
---
# Translate Case Subject and Description Fields Directly on Case Records

Translate case subject and case description on the case record so support reps can read incoming cases in their language without leaving the page. When the case language differs from the language in the rep’s user settings, the rep selects Translate in the highlight panel and switches between translated and original text. Built-in translation keeps case data in Salesforce and can shorten case handling time.

**Where:** This change applies to Lightning Experience in Group, Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions with the Service Cloud Translations add-on license.

**Who:** To translate case fields, users need the Translate Case Fields permission. Admins enable the Real-Time Case Translation org permission.

**How:** From **Setup**, in the Quick Find box, enter Real-Time Translations, and select **Real-Time Translations**. Enable **Real-Time Case Translation**. Assign the Translate Case Fields permission to eligible reps with a permission set. When the case language differs from the rep’s language, **Translate** appears in the highlight panel.

![The Real-Time Case Translation setting in Real-Time Translation settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_cases_real-time_case_translation_in_settings.png) ![Translate button on Case Page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_cases_translate_button_on_case_page.png)