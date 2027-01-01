---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 964c6714f783823176f2720750f8f9b0d81a097baf73ba0aa1c2f98480f43fe8
title: Save Partial Survey Responses for up to 999 days
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_feedback_management_save_partial_survey_responses_for_999_days.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_feedback_management_save_partial_survey_responses_for_999_days.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 051c09cfaf099bf9b3a6e0d80afc0ebffe17a98af39c0205c11d942462f96327
description: You can now save partially completed survey responses for up to 999 days, extending the time window from the previous 15-day limit. You can now configure this duration from anywhere between 1 and 999 days. The Partial Survey Settings are also located in the Default Settings.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Save Partial Survey Responses for up to 999 days

You can now save partially completed survey responses for up to 999 days, extending the time window from the previous 15-day limit. You can now configure this duration from anywhere between 1 and 999 days. The Partial Survey Settings are also located in the Default Settings.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Enterprise, Unlimited, and Developer editions where Feedback Management - Starter or Feedback Management - Growth is enabled.

**How:** When you create or clone a survey on the New survey page, select **Save partially completed survey responses after a specified time window**, and set the time window between 1 and 999 days. The response status changes from Started to Partially Completed after the configured window period, and these responses are stored in survey objects. You can select or deselect the Incomplete Survey Settings from the Default Settings even after the survey has been activated.

![Save Partial Survey Responses upto 999 days.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_260_feedback_management_save_999_days.png)

#### See Also

- [_Salesforce Help:_ Set Up Salesforce Feedback Management](https://help.salesforce.com/s/articleView?id=xcloud.concept_setup_surveys_overview.htm&type=5&language=en_US)
- [_Salesforce Help:_ Analyze Survey Responses](https://help.salesforce.com/s/articleView?id=xcloud.concept_analyze_responses_overview.htm&type=5&language=en_US)
- [_Salesforce Help:_ Compare the Supported Capabilities for Each License](https://help.salesforce.com/s/articleView?id=xcloud.concept_add_on_license.htm&type=5&language=en_US)