---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1bb98872cd04ade06f1b2c20cd60c0a72ac69d44c908adc68abd7ddfe3fbc19e
title: Troubleshoot Activities Missing in the Activity Timeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_timeline_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9b89f1719926ff26918b54a54bf7409176afa991b777ff2e14bc925f66e2ae9
description: If an activity record doesn’t appear in the Activity Timeline, verify that the required configuration and visibility settings are correctly set up. The requirements and potential solutions vary for a standard and custom activity.
products:
  - Life Sciences
release: "264"
---
# Troubleshoot Activities Missing in the Activity Timeline

If an activity record doesn’t appear in the Activity Timeline, verify that the required configuration and visibility settings are correctly set up. The requirements and potential solutions vary for a standard and custom activity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Standard Activities

If a supported standard activity, such as a Visit, Life Sciences Email, Survey Response, Inquiry, or Assessment Task, is missing from the timeline, check these common configurations.

- Required Timestamps: Each activity type uses a specific timestamp field to determine its position and visibility in the timeline. If the required timestamp field for an activity is blank, the record does not display. To identify the correct field for each activity type, see [Activities Supported by the Activity Timeline](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_get_your_org_ready_configure_supported_activities.htm&release=264.0.0&type=5 "To ensure that your engagement activities are shown in the Activity Timeline, make sure that the corresponding activity features are enabled and are set up correctly. Activity Timeline supports the display of both standard and custom activities configured in your org.").
- Activity Status: Activities appear in the timeline only if the values in their Status field (or Email Status for emails) are configured in the Activity Timeline settings. If a record’s status is not included in your configured status list, the activity is hidden. Example: If you only configure display text for the Planned status of a Visit, then visits with a Completed status will not appear. To update your settings, see [Configure Activity Timeline Display Text](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_configure_timeline_display_text.htm&language=en_US).
- Object Permissions and Sharing: Your users can only view activities for which they have the appropriate object-level access and sharing permissions. If a user cannot see a specific record, verify your Salesforce sharing model and territory configurations. For details on how sharing impacts the timeline, see [Shared Activity Visibility in the Activity Timeline](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_configure_timeline_visibility_settings.htm&language=en_US).

## Custom Activities

If a custom activity does not appear in the timeline, verify the underlying metadata and object relationships.

- Container Object Picklist Values: The Entity Type picklist field on your container custom object must include an active value that matches the API name of the custom activity object. If the API names do not match or the value is inactive, the link between the activity and the timeline fails. For setup instructions, see [Set Up the Custom Activity Container Object](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_configure_custom_activities.htm&language=en_US).
- Mobile Metadata Cache (Mobile Only): To display custom activities in the mobile app, you must configure the Object Metadata Cache with the Type set to Data for both the container custom object and the custom activity object.