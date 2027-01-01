---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab6bfc2676b879b07a857f8cbf9bc79a90d9ee0d0912ef08691562b6600655e5
title: Configure Supported Activities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_timeline_get_your_org_ready_configure_supported_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_get_your_org_ready_configure_supported_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 802c0c5415b445a2c21e1a0a555910c08e86ba1a7c6221316b5582a0f68ae373
description: To ensure that your engagement activities are shown in the Activity Timeline, make sure that the corresponding activity features are enabled and are set up correctly. Activity Timeline supports the display of both standard and custom activities configured in your org.
products:
  - Life Sciences
release: "264"
---
# Configure Supported Activities

To ensure that your engagement activities are shown in the Activity Timeline, make sure that the corresponding activity features are enabled and are set up correctly. Activity Timeline supports the display of both standard and custom activities configured in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Standard Activites:

- Assessment Task
- Inquiry
- Life Science Email
- Survey Response
- Visit

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Depending on your organization’s data access and compliance requirements, activities can be displayed either through standard Salesforce sharing or through a controlled visibility approach using a container object. For more information, see [Control Activity Visibility in the Activity Timeline](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_set_up_controlled_visibility_with_container_object.htm&release=264.0.0&type=5 "Provide high-level activity awareness to users while restricting access to underlying sensitive or regulated records.").

## Assessment Task

Assessment tasks facilitate strategic account planning as part of key account management. Complete the following steps to ensure that assessment tasks associated with an account appear in the Activity Timeline.

- Assign users the Life Sciences Key Account Management permission set or grant them access to the Assessment Task object.
- Configure Assessment Tasks and create assessment task records.
- Ensure the Due Date field is populated in all records, as the Activity Timeline uses this field as the timestamp for Assessment Task entries.

## Inquiry

Inquiries are medical or product-related questions submitted by healthcare professionals and tracked by medical or commercial teams.

Complete the following steps to ensure your users can view customer questions and responses associated with an account in the Activity Timeline.

- Configure Inquiry Management and create inquiry records.
- Ensure the Submitted Date Time field is populated in all records, as the Activity Timeline uses this field as the timestamp for Inquiry entries.

## Life Sciences Email

Life Sciences Email represents customer email communications sent to healthcare professionals or organizations and tracked in Life Sciences Cloud.

Complete the following steps to ensure that emails associated with an account appear in the Activity Timeline.

- Configure Life Sciences Email and create email records.
- Configure email actions to allow users to resend emails directly from the Activity Timeline.
- Ensure the Last Event Date field is populated in all records, as the Activity Timeline uses this field as the timestamp for email entries.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note For the Last Event Date to update correctly, the Person Account must have an Email value and a corresponding Contact Point Email record with the same email address. When an email is sent to that address using the account, the email status is updated accordingly.

## Survey Response

Survey responses capture the feedback and profiling data collected from healthcare professionals through completed surveys.

Complete the following steps to ensure that survey responses associated with an account appear in the Activity Timeline.

- Configure surveys and collection of survey responses.
- Ensure the Completion Date Time field is populated in all records, as the Activity Timeline uses this field as the timestamp for survey response entries.
- Sync survey responses to Survey Response records to ensure that survey responses collected across web and mobile are consistent in the Activity Timeline.

## Visit

Complete the following steps to ensure that visits associated with an account appear in the Activity Timeline.

- Configure Visit Management and create visit records.
- Ensure the Planned Start Time field is populated in all records, as the Activity Timeline uses this field as the timestamp for visit entries.