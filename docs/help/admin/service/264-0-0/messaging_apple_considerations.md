---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c351d9c5b08409724c825e0491774b965d2d210ec86d9ca709440c83832b3746
title: Considerations for Apple Messages for Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_apple_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_apple_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0ad892df7fcc9e49b001435b639ab285f38e698f1bbee996b6590f6466a42d4
description: With an Apple Messages for Business channel, you can help customers using Apple’s native Messages app. Review important considerations before creating an Apple Messages for Business channel in Service Cloud.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Considerations for Apple Messages for Business

With an Apple Messages for Business channel, you can help customers using Apple’s native Messages app. Review important considerations before creating an Apple Messages for Business channel in Service Cloud.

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
            <a name="messaging_apple_considerations__d554e1047"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_apple_considerations__d554e1047" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced Apple Messages for Business channels</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
            WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced LINE, and Bring Your Own
            Channel</td>

        </tr>
      </tbody>
    </table>

## Appropriate Use

When using Apple Messages for Business with Salesforce Messaging, follow Apple policies on live support, unsolicited messages, deleted conversations, trigger words, PII, privacy policies, and prohibited use cases. See the Apple documentation: [Appendix A—Policies](https://register.apple.com/resources/messages/messaging-documentation/policies).

- If a service rep opens the messaging session in multiple console tabs (for example, opening it directly and then opening it through the Messaging End User record), several known issues occur:
    - Normally, after a service rep transfers a messaging session, their AgentWork record closes and a new AgentWork record is opened for the receiving service rep. In a two-tab scenario, the AgentWork record for the service rep who transferred the session remains open in the second tab. As a result, that service rep’s stats aren’t accurate.
    - The messaging inactivity timer fails for this messaging session.

## Migrating from Another Messaging Service Provider

If you’re already communicating with customers over Apple Messages for Business through a different messaging service provider (MSP), you can’t import their conversation history or contact ID into Salesforce. However, you can change the MSP of your Apple Messages for Business account to Salesforce Messaging.

## Individual-Object Linking

To implement individual-object linking for an Apple Messages for Business channel, use the Messaging Platform Key as the unique identifier that links a messaging user record for an Apple Messages for Business channel to a contact record. See [Create a Flow to Link Individuals to Messaging Sessions](https://help.salesforce.com/s/articleView?id=service.messaging_object_linking_flow_template.htm&type=5&language=en_US).

## Content Sharing

You can send several types of content in Apple Messages for Business channels. 

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119900e150">Content Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119900e153">Supported?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Content Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d119900e150 ">Text</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d119900e153 ">Yes, up to 50,000 characters</td>

          </tr>
          <tr class="">
            <td data-label="Content Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d119900e150 ">Emojis</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d119900e153 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Content Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d119900e150 ">Images</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d119900e153 ">
              <p>Yes, up to 100 MB </p>
              <p style="margin-bottom:0;">File types: .png, .jpg, .jpeg, .bmp, .tiff</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Content Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d119900e150 ">Animated images (GIFs)</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d119900e153 ">Yes, for inbound only</td>

          </tr>
          <tr class="">
            <td data-label="Content Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d119900e150 ">Stickers</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d119900e153 ">Yes, for inbound only</td>

          </tr>
          <tr class="">
            <td data-label="Content Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d119900e150 ">Documents</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d119900e153 ">
              <p>Yes, up to 100 MB</p>
              <p style="margin-bottom:0;">File types:&nbsp; .txt, .pdf, .psd, .rtf, .xls, .xlsx, .doc, .docx,
                .ppt, .json, .pptx, .pps, .ppsx, .csv, .xml, .pkpass, .ics, .exe, .zip, .usdz</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Content Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d119900e150 ">Audio files</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d119900e153 ">
              <p>Yes, up to 100 MB</p>
              <p style="margin-bottom:0;">File types: .mp3, .caf</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Content Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d119900e150 ">Video files</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d119900e153 ">
              <p>Yes, up to 100 MB</p>
              <p style="margin-bottom:0;">File types: .mov, .mp4, .3gp</p>
            </td>

          </tr>
        </tbody>
      </table>

Apple Messages for Business channels have these limitations related to sharing content.

- If a customer sends unsupported content such as an .mpeg file, an error message notifies service reps that the customer sent a message with unsupported content. Service reps can ask the customer to share the information another way.
- When a customer sends an image, the service rep sees a preview in the Service Console and can download the image. File previews aren’t supported, but reps can download files.
- Service reps see customers’ tapback reactions, but can’t add their own.