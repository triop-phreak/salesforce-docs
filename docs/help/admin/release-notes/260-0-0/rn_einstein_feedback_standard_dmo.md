---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 779a86eccf30f3c329c23e3f6ae671ee6e5c761c21f758b58b82b86d536dc3e3
title: Build on Standard DMOs for Audit and Feedback Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_feedback_standard_dmo.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_feedback_standard_dmo.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7b8841418e76b502f21e40fcf99ae746cb32eda27e49e6fdd73921e891094ca
description: Build analytics and reporting capabilities on new standard data model objects (DMOs) to gain greater versatility across Salesforce products like Tableau Next. Continue to use your existing reports, dashboards, and queries built on custom DMOs.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Build on Standard DMOs for Audit and Feedback Analytics

Build analytics and reporting capabilities on new standard data model objects (DMOs) to gain greater versatility across Salesforce products like Tableau Next. Continue to use your existing reports, dashboards, and queries built on custom DMOs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Build dashboards, reports, and queries using the standard DMOs. Salesforce will implement future updates to Audit and Feedback schema in standard DMOs but not custom DMOs.

**What:** Both a new standard DMO and a legacy custom DMO map to an existing data lake object (DLO). For example, the new, standard DMO (AI Feedback) and the legacy, custom DMO (GenAIFeedback) are both mapped to the GenAIFeedback DLO. Because both DMOs point to the same data in the DLO, you can use reports, dashboards, and queries built on either one.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions. Setup for AI agents is available on the desktop site.

**When:** This change is available starting April 17, 2026.

**How:** For active orgs, there’s nothing for you to do. The standard DMOs are provisioned automatically. For trial or free orgs, if Einstein Audit and Feedback is on, turn it off and on again, as described in [Set Up Einstein Generative AI Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_setup.htm&type=5&language=en_US). To view DMO-DLO mappings, open Data 360, go to the Data Model tab, select a new standard DMO, then view its mappings.

#### See Also

- [_Salesforce Help_: Data Model for Generative AI Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_model.htm&type=5&language=en_US)