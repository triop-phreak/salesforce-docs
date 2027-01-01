---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dab41e58187a13973989e99d370024c0c75ba5e511b5da0fc5fe304b314d35c
title: Update Facebook Messaging Components to Use External Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_facebook_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_facebook_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3f77001757e8cf0139f388ab032699fe63ba3dfa93a8898e136c286a12ed6e7
description: Meta requires approved utility templates for outbound Facebook messages. Update your messaging components to use them so automated messages keep working.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Update Facebook Messaging Components to Use External Templates

Meta requires approved utility templates for outbound Facebook messages. Update your messaging components to use them so automated messages keep working.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a name="messaging_facebook_templates__d1263e616"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_facebook_templates__d1263e616" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced Facebook Messenger channels</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
              WhatsApp, Enhanced SMS, Enhanced Apple Messages for Business, Enhanced LINE, and Bring
              Your Own Channel</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you have an enhanced Facebook channel with a notification messaging component that uses a media format.

Meta now requires every automated outbound message sent through an enhanced Facebook channel to use a Meta-approved utility template. Freeform text and media formats are no longer supported. After the change takes effect, notification messaging components that use the media or text format stop working.

To keep your automated messages working, point each notification messaging component at an approved utility template by using the external template format.

1. To refresh your Facebook channel connection, locate your Facebook channel under Messaging Settings and click **Refresh Connection**. On the pop-up, click **Reauthenticate to Facebook**, then **Refresh Connection**.
    
    This one-time step pulls the updated channel settings into your Salesforce org so that External Templates and utility messaging work correctly. If you skip this step, the template options may not appear on your channel.
2. In the messaging component builder, open the notification messaging component that uses the media or text format.
3. In Component Formats, delete any media formats.
    
    Since text formats can't be deleted, move External Template format to the top of the format priority list (above Text) to ensure outbound messages that use text formats still work.
4. Click **Add Format**, select **External Template**, and then click **Done**.
    
    ![The Add a messaging format window with External Template selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_facebook_add_format.png)
5. In the Select a Facebook Page window, select the Facebook page that you want to add the template for, and then click **Done**.
6. In the Select a template from the library window, select the global template that fits your use case, and then click **Save**.
    
    To check the template content before you select it, click the preview icon next to the template.
    
    ![The template library with a template preview displayed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_facebook_template_library.png)
7. In Component Properties, expand each variable in the template’s message body, select a **Type** of **Literal**, **Constant**, or **Parameter**, and then enter a value.
    
    To keep each message personalized, add a parameter for variables such as the customer’s first name.
    
    ![The Component Properties panel showing values for the template variables](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_facebook_template_properties.png)
8. Click **Save**, and then click **Activate**.
    
    The component is now linked to an approved utility template on your Facebook page.

To confirm that the update works, send a test message from the component and verify that it’s delivered through Facebook.