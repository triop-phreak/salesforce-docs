---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e1a48b9dc6e5d10ef43b4c55ee4f2dfc1d7360729e81555105837f503054d6e
title: Considerations and Limitations for Using the Legacy Web Chat Migration (Beta) Tool
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/lc_migrate_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.lc_migrate_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ab63629ababbbf388f7c33fb7e7f03815bd559716900fae833ba765096c71a7
description: Before you migrate from Legacy Chat to Enhanced Chat, review what is and isn’t migrated.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Considerations and Limitations for Using the Legacy Web Chat Migration (Beta) Tool

Before you migrate from Legacy Chat to Enhanced Chat, review what is and isn’t migrated.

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
            <a name="lc_migrate_2__d984e335"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="lc_migrate_2__d984e335" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat and Enhanced Web Chat channels</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced Apple
            Messages for Business, Enhanced LINE, and Bring Your Own Channel</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Beginning in June 2025, Messaging for In-App and Web is changing its name to Enhanced Chat. During this transition, you can possibly see references to both names in our documentation. We wish we could magically update the name everywhere at once, and we thank you for your patience as we evolve.

## What Is Migrated

- Your branding elements. [Learn More](https://help.salesforce.com/s/articleView?id=service.miaw_configure_web_deployment_1.htm&type=5&language=en_US).
- Some custom labels from Legacy Chat are migrated in one language per run through the migration tool. [Learn More](https://help.salesforce.com/s/articleView?id=service.legacy_to_enhanced_migration_labels.htm&release=264.0.0&type=5 "Some Legacy Chat labels are migrated to Enhanced Chat with the Legacy Web Chat Migration (Beta) tool. Review which labels come over automatically. Then review which labels you can customize manually once you set up Enhanced Chat.").
- Customer Idle Timeout. A time between 5 and 30 minutes is migrated to the Customer Inactivity settings. Automatically mark conversations inactive after a period of customer inactivity is selected. [Learn more](https://help.salesforce.com/s/articleView?id=service.messaging_auto_end.htm&type=5&language=en_US).
- The queue that you used in Legacy Chat routing. In Enhanced Chat, add Messaging User and Messaging session as the supported objects to the Queue to work with MIAW. [Learn More](https://help.salesforce.com/s/articleView?id=service.lc_migrate_3.htm&release=264.0.0&type=5 "Set up a domain where you’ll host Enhanced Chat. Use the Legacy Web Chat Migration (Beta) tool to migrate to Enhanced Chat. And then take the required and optional next steps after using the tool.").
- Whether you chose to allow Legacy Chat customers to download a transcript. This determines whether the Let customers download their conversation transcripts box is selected in Enhanced Chat. [Learn More](https://help.salesforce.com/s/articleView?id=service.miaw_download_transcript.htm&type=5&language=en_US).
- Whether you chose to enable and require Terms and Conditions in Legacy Chat. This determines whether the Show Terms and Conditions in pre-chat and Require users to accept Terms and Conditions before chatting boxes are selected in Enhanced Chat. [Learn More](https://help.salesforce.com/s/articleView?id=service.messaging_terms_and_conditions.htm&type=5&language=en_US). If you do have Terms and Conditions acceptance enabled, your terms and conditions label will migrate to the custom labels page, where you have the option to make edits and add a placeholder. [Learn More](https://help.salesforce.com/s/articleView?id=service.miaw_custom_labels.htm&type=5&language=en_US).

## What Isn’t Migrated

- Offline Support. [In Enhanced Chat, consider creating a case when a message is initiated outside of business hours](https://help.salesforce.com/s/articleView?id=service.miaw_create_case_outside_business_hours.htm&type=5&language=en_US).
- Prechat data. [Re-create your prechat form in Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_configure_web_deployment_1.htm&language=en_US&type=5).
- Custom Lightning Web Components (LWCs). [Create new LWCs in Enhanced Chat](https://developer.salesforce.com/docs/service/messaging-web/guide/custom-ui-component.html).
- Customer Idle Timeout Warning. [Recreate this warning with a customer inactivity Auto-Response](https://help.salesforce.com/s/articleView?id=service.messaging_components_auto_response.htm&type=5&language=en_US).
- Some of the custom labels from Legacy Chat aren’t used in Enhanced Chat. Learn which custom labels are migrated to Enhanced Chat. [Learn which additional custom labels you can create in Enhanced Chat](https://help.salesforce.com/s/articleView?language=en_US&id=service.miaw_custom_labels.htm&type=5).
- Your Legacy Chat site endpoint. You receive a new site endpoint for your Enhanced Chat embedded service deployment, which you can view on the Embedded Service Deployment Settings page.
- The Legacy Chat code snippet. [Configure and copy your new code snippet for Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_configure_web_deployment_1.htm&type=5&language=en_US).
- The Omni Flow that you used to route Legacy Chat. [Create a new Omni Flow for your Enhanced Chat configuration](https://help.salesforce.com/s/articleView?id=service.miaw_prepare_org_1.htm&type=5&language=en_US).
- Custom Agent Name isn't migrated. [To protect the identity of your Enhanced Chat service reps, create agent aliases](https://help.salesforce.com/s/articleView?id=service.service_presence_create_presence_configurations.htm&type=5&language=en_US).
- Post Chat Surveys. [Re-create a post-chat survey in Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.messaging_components_post_chat_survey.htm&type=5&language=en_US).
- Reports. [Re-create your reports in Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_from_chat_reporting.htm&type=5&language=en_US).
- Some Legacy Chat features aren’t migrated because they aren't supported in Enhanced Chat. [Learn which features carry over to Enhanced Chat.](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US)

#### See Also

- [_Trailhead_: Migrating from Legacy Chat to Enhanced Chat](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat)
- [Enhanced Chat FAQ](https://help.salesforce.com/s/articleView?id=service.miaw_faq.htm&release=264.0.0&type=5 "Review answers to commonly asked questions about Enhanced Chat, formerly Messaging for In-App and Web.")