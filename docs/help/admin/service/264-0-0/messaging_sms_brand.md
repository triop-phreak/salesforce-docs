---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37735474e82ac81207144352215ce8b40e25756ce3d04d8c0306723934ebd357
title: Request a Brand for a 10-Digit Long Code (US and Canada)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_sms_brand.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_sms_brand.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2140d177217f87229f407fdfb785b435bf8b36f1d85bb5064bcd1c5cf51c5bdb
description: Every SMS channel linked to a 10-digit US or Canadian long code requires a brand in Service Cloud. You can request one brand for each purchased 10-digit long code (10DLC).
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Request a Brand for a 10-Digit Long Code (US and Canada)

Every SMS channel linked to a 10-digit US or Canadian long code requires a brand in Service Cloud. You can request one brand for each purchased 10-digit long code (10DLC).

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
              <a name="messaging_sms_brand__d455e672"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_sms_brand__d455e672" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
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

Brands for 10-digit long codes in Service are supported only in the United States and Canada. If you have the Agentforce Contact Center Digital add-on, you need country-specific licenses to register brands.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note You can request a brand from your production org only.

## Submit Your Registration Request

Your brand request can take up to five business days to process. The duration depends on how long it takes for the SMS ecosystem's third-party vetting partner to approve your request.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note If enabled, the Agentforce Brand Registration Assistant can help validate and process the 10DLC brand registration information that is input. This tool uses generative AI, which is known to include inaccurate or harmful responses. Review the output for accuracy and safety. You assume responsibility for the output when making business decisions.

1. Collect the information listed in the [Brand Request](https://help.salesforce.com/s/articleView?id=service.messaging_channel_sms_samples.htm&release=264.0.0&type=5) section.
2. From Setup, in the Quick Find box, enter Regulatory Compliance, and select **Regulatory Compliance**.
3. On the **10DLC Brands** tab, click **Register Brand**.
4. Enter the company's details, and then click **Save & Continue**.
5. Enter the contact information and address details, and then click **Submit**.

You can view each request's progress on the Regulatory Compliance page. Here are the possible states for your 10DLC brand request:

- **Requested**: Your request is submitted and is awaiting review.
- **Re\_Requested**: You've submitted the request again.
- **Pending**: Your request is being reviewed.
- **Verified**: Your request is approved.
- **Unverified**: Your request isn’t approved.
- **Rejected**: Your request isn’t approved. Try requesting the brand again.

You can save a draft of your request and return to it later. You can save up to 10 drafts of each type of request, including brands, campaigns, and codes.

On the **10DLC Brands** tab, under the Denial Reason column, you can review the reasons for rejection. If the review process requires corrections, click **Edit and Resubmit Request** to edit and resubmit the request. If the request is rejected twice, Salesforce emails your support contact to address the issue.

## Improve Brand Messaging Throughput

When a brand achieves a higher vetting score, its messaging throughput increases, letting it send more messages each minute or day. If you have your brand vetting score, import it to improve the brand's messaging throughput.

For more information on messaging throughput and vetting score requirements for certain carriers, see slide numbers 27 and 28 of the [Campaign Registry CSP User Guide](https://www.campaignregistry.com/wp-content/uploads/CSP-User-Guide_April-2025-v3.pdf).

1. From Setup, in the Quick Find box, enter Regulatory Compliance, and select **Regulatory Compliance**.
2. On the **10DLC Brands** tab, click **Register Brand**.
3. Click the ![Down Arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/down_120.png) icon corresponding to your brand request, and then click **Import Vetting Details**.
    
    The **Import Vetting Details** action is available for brand requests that are in Vetted status, and for requests where vetting status is Failed or Not Vetted. Aegis Mobile, Campaign Verify, and WMC Global are available as vetting partners.
4. Enter import vetting details.
5. Click **Submit**.