---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc590e1f6dfa4b3a7e5ecf9e54b7ea6b24c9662327eb1faf6a3b03a6bba6f5ae
title: Track Engagement with Personalized Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_experience_mobile_engagement_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_engagement_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80b692190a5ccdc266edbad61a023f784f9c0cec99544f70314b5a11c456fb77
description: To measure how customers interact with personalized content, configure engagement tracking on your connector. Tracking sends view, click, and dismiss events to Data 360 when users interact with personalized content. Configure tracking once per content schema, and it applies automatically to every personalization point that uses that schema.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Track Engagement with Personalized Content

To measure how customers interact with personalized content, configure engagement tracking on your connector. Tracking sends view, click, and dismiss events to Data 360 when users interact with personalized content. Configure tracking once per content schema, and it applies automatically to every personalization point that uses that schema.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5501e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5501e38 ">To configure engagement tracking on a connector:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5501e38 ">Data Cloud admin</td>

          </tr>
        </tbody>
      </table>

This topic applies to both web and mobile personalization. Only Data 360 engagement events are supported. Profile, cart, and order events aren't supported. Tracking is configured per connector, because the connector handles event ingestion.

For mobile personalization, the corresponding tracking functionality must be implemented in your native components. The SDK configuration enables the tracking pipeline, but each component must call the tracking APIs for view, click, and dismiss events to be sent.

- Your connector (web or mobile) is configured.
- The Data 360 engagement event you want to track is set up.
- The content schema for the personalization points you want to track is available.

1. From Setup, in the Quick Find box, enter **Data Cloud Setup**, and then select **Data Cloud Setup**.
2. Select **Websites and Mobile Apps**, and then select your connector.
3. Select the **Personalization** tab.
4. In **Personalization Engagement Tracking**, select **Add Tracking Event**.
5. For **Content Schema**, select the content schema to apply this tracking configuration to.
6. For **Event Type**, select the Data 360 engagement event to send when users interact with personalized content.
7. If the **Event Fields** section appears, map each field to a value.
    1. For each field, set the **Mapping Type**.
        
          
        | Mapping Type | When to Use | Value |
        | --- | --- | --- |
        | Content Schema Attribute | Use a value from the content schema. | Select the content schema attribute. |
        | Action | Use the action name (view, click, or dismiss). | Set automatically. |
        | Static Value | Use a fixed value for every event. | Enter the value to send. |
    2. Required fields are marked **Required**. To add an optional field, select **Add Event Field**, and then select a field.
8. To customize the API name or action names, expand **Advanced Settings**.
    
      
    | Field | Default Value | Description |
    | --- | --- | --- |
    | API Name | Auto-generated from the content schema. | The API name for this tracking event. Edit to customize. |
    | View Action | personalization-view | The action name sent for view events. |
    | Click Action | personalization-click | The action name sent for click events. |
    | Dismiss Action | (none) | The action name sent for dismiss events. Optional. |
9. Select **Save**.

The tracking event appears in the Personalization Engagement Tracking list.

#### See Also

- [Create a Mobile Experience Template](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_template_create.htm&release=264.0.0&type=5 "Create an experience template to define how personalized content renders in your mobile app. A mobile template references a component registered in connector setup, which handles the native rendering. The template carries the content data the component displays.")
- [Low-Code Mobile Personalization](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-lowcode.html)