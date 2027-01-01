---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e28903295f34cca601a52a8357bffb5ac2c2faf2438f83ba22978c89c368fd8
title: Track Engagement with Personalized Content on Your Website
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_experience_web_engagement_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_web_engagement_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3d4baccf92bdcd4593feba11331d51ee8029978b72b763149354acb8e6efa6a
description: To measure how visitors interact with personalized content on your website, configure engagement tracking on your web connector. Tracking sends view and click events to Data 360 when visitors interact with personalized content. Configure tracking once per content schema, and it applies automatically to every personalization point that uses that schema.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Track Engagement with Personalized Content on Your Website

To measure how visitors interact with personalized content on your website, configure engagement tracking on your web connector. Tracking sends view and click events to Data 360 when visitors interact with personalized content. Configure tracking once per content schema, and it applies automatically to every personalization point that uses that schema.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31656e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31656e38 ">To configure engagement tracking on a connector:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31656e38 ">Data Cloud admin</td>

          </tr>
        </tbody>
      </table>

This topic applies to web personalization. For mobile apps, see [Track Engagement with Personalized Content](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_engagement_tracking.htm&release=264.0.0&type=5 "To measure how customers interact with personalized content, configure engagement tracking on your connector. Tracking sends view, click, and dismiss events to Data 360 when users interact with personalized content. Configure tracking once per content schema, and it applies automatically to every personalization point that uses that schema."). Only Data 360 engagement events are supported. Profile, cart, and order events aren't supported. Tracking is configured per connector, because the connector handles event ingestion.

Personalization uses engagement data to learn how visitors interact with your site, so it can make recommendations more accurate over time. The same data supports reporting and analytics in Data 360.

Before you begin, make sure that these requirements are met.

- Your web connector is configured.
- The Data 360 engagement event that you want to track is set up and defined in your Data 360 web schema. Data 360 uses the schema's event types, fields, and required fields to categorize events correctly.
- The content schema for the personalization points that you want to track is available.

1. From Setup, in the Quick Find box, enter Data Cloud Setup, and then select **Data Cloud Setup**.
2. Select **Websites and Mobile Apps**, and then select your web connector.
3. Select the **Personalization** tab.
4. In **Personalization Engagement Tracking**, select **Add Tracking Event**.
5. For **Content Schema**, select the content schema to apply this tracking configuration to.
    
    Every content schema that you configure uses the event field mappings that you set in the Mapping Type table later in this procedure.
6. For **Event Type**, select the Data 360 web event from the connector schema to send when visitors interact with personalized content.
7. If the **Event Fields** section appears, map each required field to a value by setting its **Mapping Type**.
    
      
    | Mapping Type | When to Use | Value |
    | --- | --- | --- |
    | Content Schema Attribute | Use a value from the content schema. | Select the content schema attribute. |
    | Action | Use the action that the visitor performs, such as view or click. The value is set automatically. To override a default, enter a custom value. Defaults: `personalization-view` for views and `personalization-click` for clicks. | Set automatically. |
    | Static Value | Use a fixed value for every event. | Enter the value to send. |
    
    To map an optional field, select **Add Event Field**, and then select the field.
8. To customize action values, expand **Advanced Settings**.
    
      
    | Field | Default Value | Description |
    | --- | --- | --- |
    | API Name | Auto-generated from the content schema. | The API name for this tracking event. Edit to customize. |
    | View Action | `personalization-view` | The action name sent for view events. |
    | Click Action | `personalization-click` | The action name sent for click events. |
9. Select **Save**.

The tracking event appears in the Personalization Engagement Tracking list.

**No Schema (Default)** is a fallback option. If a personalization point uses a content schema that doesn't have engagement tracking configured, Personalization uses the default tracking configuration instead.

To make sure that events are still tracked in these cases, configure engagement tracking for **No Schema (Default)**. Follow the steps in this topic, and for **Content Schema**, select **No Schema (Default)**.

#### See Also

- [Web and Mobile App Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_web_mobile_app_connector.htm&type=5&language=en_US)
- [Capture Web Interactions](https://developer.salesforce.com/docs/data/salesforce-interactions-sdk/guide/c360a-api-salesforce-interactions-web-sdk.html)