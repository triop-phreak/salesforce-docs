---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c20b915cddbd70beaadc2b0b31776ae3b132713fe26ea04fde66a95db4e45fe8
title: Request a Campaign for a 10-Digit Long Code (US and Canada)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_sms_campaign.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_sms_campaign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 732ff105164a5ceb3f1c7210efc4d69986e847d98e9d2c960dec0d1bd44508c1
description: Every SMS channel linked to a 10-digit US or Canadian long code requires a campaign in Service Cloud. Before you can request a campaign, you must obtain a brand.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Request a Campaign for a 10-Digit Long Code (US and Canada)

Every SMS channel linked to a 10-digit US or Canadian long code requires a campaign in Service Cloud. Before you can request a campaign, you must obtain a brand.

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
              <a name="messaging_sms_campaign__d851e672"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_sms_campaign__d851e672" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced SMS channels</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
              WhatsApp, Enhanced Facebook Messenger, Enhanced Apple Messages for Business, Enhanced
              LINE, and Bring Your Own Channel</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note You can request a campaign from your production org only.

## Considerations

Campaigns for 10-digit long codes in Service are supported only in the United States and Canada. Processing your campaign request can take up to 10 business days, depending on the time needed for carriers and aggregators to provide approval.

You can request one campaign for each purchased 10-digit long code (10DLC). If you have the Agentforce Contact Center Digital add-on, you need country-specific licenses to register campaigns. Although you can use up to 48 10-digital long codes for one campaign, we recommend using only one code for each campaign. If you require more than 49 numbers, email messagingregistration@salesforce.com to request a number pool to be added to the approved campaign. This secondary approval requires additional vetting from the SMS carriers, and takes up to 10 extra business days.

## Submit Your Campaign Request

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note If enabled, the Agentforce Campaign Registration Assistant can help validate and process the 10DLC campaign registration information that is input. This tool uses generative AI, which is known to include inaccurate or harmful responses. Review the output for accuracy and safety. You assume responsibility for the output when making business decisions.

1. Collect the information listed in the [Campaign Request section](https://help.salesforce.com/s/articleView?id=service.messaging_channel_sms_samples.htm&release=264.0.0&type=5 "Use this information to create your opt-in, opt-out, and help messages for your SMS campaigns in Service Cloud. All keywords are case-insensitive."), and review the sections related to opt-in, opt-out, and help.
2. From Setup in a production org, in the Quick Find box, enter Regulatory Compliance, and select **Regulatory Compliance** under Messaging. This page is read-only in sandbox orgs.
3. On the **10DLC Campaigns** tab, click **Register Campaign**.
4. Enter the campaign overview details, and then click **Save & Continue**.
5. Enter the campaign and content attributes, and then click **Save & Continue**.
6. Enter the opt-in information, and click **Save & Continue**.
7. Enter the opt-out and help keywords information, and click **Submit**.

You can view each request's progress on the Regulatory Compliance page. Here are the possible states for your campaign request.

- **Requested**: Your request was submitted and is awaiting review.
- **Re\_Requested**: You've submitted the request again.
- **Pending**: Your request is being reviewed.
- **Registered**: Your request is approved.
- **Registered - Awaiting Number Pool Request**: Your request is in the queue.
- **Rejected**: Your request isn’t approved.
- **Suspended**: Your campaign is suspended and can’t be used. Contact Salesforce Customer Support for help.
- **Expired**: Your request has expired. Create a new request.

You can save a draft of your request and return to it later. You can save up to 10 drafts of each type of request, including brands, campaigns, and codes.

You can also review the reasons for rejection. If the review process requires corrections, edit the request by clicking the arrow next to the request and selecting **Edit and Resubmit Request**. If your request is rejected twice, Salesforce emails your support contact to address the issue. For help, see [Salesforce Campaign Rejection Error Codes](https://help.salesforce.com/s/articleView?id=002186625&type=1&language=en_US).

To ask about traffic enablement, contact messagingregistration@salesforce.com and provide the case number you received after submitting the campaign registration form.

## Registering with The Campaign Registry

You can request a 10-digit long code (10DLC) to send SMS messages to end users, subject to certain country and use case restrictions. A 10DLC phone number is registered for use by a single sender and for a single use case. This registration process gives the mobile carriers insight into the approved use cases for each phone number that is used to send messages.

The Campaign Registry is the industry organization that collects 10DLC registration information and manages brand and campaign registrations. The information you provide to Salesforce for 10DLC registration is shared with the Campaign Registry to facilitate the registration process. For more information about how the Campaign Registry uses your information, see the FAQ on the [Campaign Registry website](https://www.campaignregistry.com/resources/). If your brand or campaign is rejected for any reason during the registration process, Salesforce doesn’t determine the reason for brand or campaign rejections. This is done solely by third-party reviewers that are determined by the applicable mobile carriers. However, Salesforce can help guide you through the correct course of action to fix and resubmit your brand or campaign.