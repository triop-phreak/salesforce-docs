---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1e1ec26e59a176200bc6771a53e37c9ab14a2b8a97536d0c6027a5a9ba3e99f
title: Security and Data Storage for Einstein Conversation Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/ci_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.ci_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 351d3e152cb64748028a2f182e74a43ea74468f8ec11158d08ba3171de723acd
description: Review our policies around security and data storage specific to Einstein Conversation Insights.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Security and Data Storage for Einstein Conversation Insights

Review our policies around security and data storage specific to Einstein Conversation Insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Einstein Conversation Insights, which is available in <strong>Starter</strong>, <strong>Pro</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> Editions</td></tr></tbody></table>

Our [Trust and Compliance](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/) site has detailed information about Salesforce services, including [Einstein Platform Security, Privacy, and Architecture](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/misc/einstein-platform-security-privacy-and-architecture.pdf) and [Einstein Platform Notices and License Information](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/misc/einstein-platform-notices-and-license-information.pdf).

Salesforce Einstein uses global predictive models to provide customers with meaningful predictions. Personally Identifiable Information (PII) is not used in these models. Customer data from Einstein Conversation Insights is not used to train these models. To opt out of global models, see [Manage Salesforce Access to Customer Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_consent_optout.htm&type=5&language=en_US).

For more information about data policies across Einstein features, see [Manage Data Policies for Einstein Features](https://help.salesforce.com/s/articleView?id=xcloud.aac_manage_data_policies.htm&type=5&language=en_US) and [Einstein and Data Usage in Sales, Service, and Einstein Platform](https://help.salesforce.com/s/articleView?id=xcloud.admin_einstein_features_data_usage.htm&type=5&language=en_US).

## Call Privacy

Voice and video call record access is controlled by role hierarchy and sharing rules by default. Managers can review calls made by their entire team and share call collections.

For information about managing record access, see [Create Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_create.htm&type=5&language=en_US).

For any call that has a related record, the call is visible in the activity timeline of that record for those that have access to the voice or video call.

## Recording Provider Data Security

Data security is a top priority, and Einstein Conversation Insights only crawls recordings made by authenticated Einstein Conversation Insights users.

Video meetings are processed by Einstein Conversation Insights only if they are owned by an ECI user and include external participants based on domain name, or recorded meetings that include only a single internal ECI user.

If users are logged in as a guest or are calling in from a meeting room, ECI does not get an email address of these participants from the recording provider. These calls are considered external and are processed.

Improve speaker identification by turning on [Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&type=5&language=en_US). ECI can use Einstein Activity Capture calendar integration to match call participants with existing contact records.

Salesforce admins have the ability to exclude specific domains for the entire company, and individual users can also exclude domains as needed. For more information, see [Manage Excluded Addresses and Domains for Video Integration Users](https://help.salesforce.com/s/articleView?id=sales.video_zoom_setup_excluded_addresses.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note For Microsoft Teams, Read All permission is required to give Einstein Conversation Insights access to call records. Access can’t be limited at this time due to Microsoft Teams limitations. As with other recording providers, only call records made by authenticated ECI users are processed internally. Microsoft Teams recordings are left on Teams servers and only transcripts and insights processed by ECI are stored in Salesforce. For more information, see [Data Security for Microsoft Teams Integration with Einstein Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.video_teams_security.htm&type=5&language=en_US).

## Data Storage

ECI data, including transcripts and generative conversation insights are stored natively in standard Salesforce objects, and this data now counts toward your organization’s total Salesforce data storage capacity.

Voice call recordings from telephony providers are stored in Salesforce for two years and don’t count against your data storage limits. This does not apply if you’re using a native Salesforce telephony provider such as Sales Dialer. Dialer call recordings are saved as files in Salesforce.

An hour of recording takes up roughly 15 MB of storage space, and the same sharing rules apply to recordings as other files in Salesforce. Admins can delete video call recordings from the Recording Management page in Setup.

To extend the retention period for voice calls, reach out to Salesforce Support.

Video conferencing calls are live-streamed when you access the video record page. Video calls are stored according to the settings of each video recording provider, and must be accessible through cloud storage to be processed by Einstein Conversation Insights.

Video calls that users upload manually to Einstein Conversation Insights must be in the MP4 format and under 2 GB. Each user can upload a maximum of 3 video call recordings in a day.

These calls are stored in Salesforce for two years and don’t count against your data storage limits. To extend the retention period for these video calls, reach out to Salesforce Support.

The default retention policy for some other types of Einstein Conversation Insights data is also two years. This includes call transcripts, call insights, call structure, and generative conversation insights. To extend the retention policy for these types of data, reach out to Salesforce Support.

For information about data storage for the email and event data in Einstein Activity Capture, see [Data Retention and Storage for Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_data_retention.htm&language=en_US).

## Record Deletion

Records can be deleted from voice or video call record pages.

Admins can also use Setup to delete video call records, recordings, and participants by email. Enter Delete Video Calls in the Quick Find box in Setup and select **Delete Video Calls**.

Voice recordings are stored with the voice call record, which admins can manually delete. This deletes all data associated with the recording, including the transcript, comments, and any call insights.

Salesforce Support is also available to help delete records.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Starting in Summer ’25, Einstein Activity Capture (EAC) Activity 360 Reporting and Activity Metrics aren’t available in Einstein Conversation Insights (ECI) unless previously set up. If you’re already using data from Activity 360 Reporting and Activity Metrics in ECI, such as Unified Activity Insights and any related reports, you can continue to do so until these EAC reporting tools are retired. See [Einstein Activity Capture Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement](https://help.salesforce.com/s/articleView?id=004633781&type=1&language=en_US).