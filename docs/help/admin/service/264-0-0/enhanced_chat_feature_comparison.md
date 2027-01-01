---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe085dbf0c5b9d38920a7de77231d8bfae53acd07e48479d12f38b16591d9659
title: Compare Enhanced Chat v1 to Enhanced Chat v2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/enhanced_chat_feature_comparison.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.enhanced_chat_feature_comparison.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec3d174f4f52e2c11c4e8e3c67f897dbbfd2c9342afa9ffc9b50ca11139bb92a
description: Review the tables to learn what is and isn’t available in the Enhanced Chat v2. We’ve broken features out by what’s available in Messaging Channel Settings, Embedded Service Deployment Settings, and Additional Features.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Compare Enhanced Chat v1 to Enhanced Chat v2

Review the tables to learn what is and isn’t available in the Enhanced Chat v2. We’ve broken features out by what’s available in Messaging Channel Settings, Embedded Service Deployment Settings, and Additional Features.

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
            <a name="enhanced_chat_feature_comparison__d696e991"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="enhanced_chat_feature_comparison__d696e991" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced Web Chat channels</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced WhatsApp, Enhanced Facebook Messenger, Enhanced
            SMS, Enhanced Apple Messages for Business, Enhanced LINE, and Bring Your Own
            Channel</td>

        </tr>
      </tbody>
    </table>

## Messaging Channel Settings

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129639e105"><strong>Setting Name</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129639e109"><strong>V1</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129639e113"><strong>V2</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129639e117"><strong>In-App</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129639e121"><strong>Custom Client</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e105 d129639e109 d129639e113 d129639e117 d129639e121 "><strong>General
                Info</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Channel Name</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Developer Name</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e105 d129639e109 d129639e113 d129639e117 d129639e121 "><strong>User
                Verification</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Add User Verification</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Authorization Token Expiration Time (Unverified Users)</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Authorization Token Expiration Time (Verified Users)</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e105 d129639e109 d129639e113 d129639e117 d129639e121 "><strong>ReCAPTCHA</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Use reCAPTCHA</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">reCAPTCHA API Key Pair</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e105 d129639e109 d129639e113 d129639e117 d129639e121 "><strong>Omni-Channel
                Routing</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Routing Type</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Flow Definition</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Fallback Queue</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Queue</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Agentforce Service Agent</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e105 d129639e109 d129639e113 d129639e117 d129639e121 "><strong>Estimated Wait
                Time</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Show estimated wait time</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e105 d129639e109 d129639e113 d129639e117 d129639e121 "><strong>Automated
                Responses</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Conversation Acknowledgement</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Start Conversation</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">End Conversation</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Inactive Conversation</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e105 d129639e109 d129639e113 d129639e117 d129639e121 "><strong>Message Consent
                Settings</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Opt-Out Keywords</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">N</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Opt-Out Confirmation</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">N</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e105 d129639e109 d129639e113 d129639e117 d129639e121 "><strong>Customer
                Inactivity</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Automatically mark conversations inactive after a period of
              customer inactivity</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Minutes to Timeout</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Warn customers before inactivation</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Warning Time</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Inactivation Warning</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e105 d129639e109 d129639e113 d129639e117 d129639e121 "><strong>Attachments</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Let customers send attachments to service reps</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e105 d129639e109 d129639e113 d129639e117 d129639e121 "><strong>Transcript
                Downloads</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Let customers download their conversation transcripts</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e105 d129639e109 d129639e113 d129639e117 d129639e121 "><strong>Fallback
                Message</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Add Fallback Message</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">N</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e105 d129639e109 d129639e113 d129639e117 d129639e121 "><strong>Chat Button
                Visibility</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Set chat button visibility based on agent availability</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">N</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e105 d129639e109 d129639e113 d129639e117 d129639e121 "><strong>Custom
                Parameters</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Support</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e105 d129639e109 d129639e113 d129639e117 d129639e121 "><strong>Parameter
                Mappings</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e105 ">Support</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e109 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e113 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e117 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e121 ">Y</td>

          </tr>
        </tbody>
      </table>

## Embedded Service Deployment Settings

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129639e802"><strong>Setting Name</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129639e806"><strong>V1</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129639e810"><strong>V2</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129639e814"><strong>In-App</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129639e818"><strong>Custom Client</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e802 d129639e806 d129639e810 d129639e814 d129639e818 "><strong>Settings</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Show delivery and read receipts</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Show Typing Indicators</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">N</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Show emoji keyboard</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">N</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Customize Enter or Return functionality</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">N</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Show terms and conditions in Pre-Chat</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Require users to accept Terms and Conditions before
              chatting</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Set business hours</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Customize with code settings</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">N</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">N</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e802 d129639e806 d129639e810 d129639e814 d129639e818 "><strong>Branding</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Component Colors</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Custom Fonts</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Custom Images</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Custom Chat Window Dimensions</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">N</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e802 d129639e806 d129639e810 d129639e814 d129639e818 "><strong>Pre-Chat</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Visible Pre-Chat </td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Hidden Pre-Chat</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Pre-Chat Display Frequency (Every Conversation)</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Pre-Chat Display Frequency (Every Session)</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">N</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">Y</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e802 d129639e806 d129639e810 d129639e814 d129639e818 "><strong>Custom
                Labels</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Set Custom Labels for Chat</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">N</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e802 d129639e806 d129639e810 d129639e814 d129639e818 "><strong>Code
                Snippet</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Copy a code snippet for your site</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">Y</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e802 d129639e806 d129639e810 d129639e814 d129639e818 "><strong>Custom UI
                Components</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Add Custom LWC Components to Pre-Chat Form</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Add Custom LWC Components to Header</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Add Custom LWC Components to Text Message Bubble</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">N</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">N</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e802 d129639e806 d129639e810 d129639e814 d129639e818 "><strong>Test Chat</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Test Chat Simulation</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">N</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e802 d129639e806 d129639e810 d129639e814 d129639e818 "><strong>Chat
                Invitations</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Send Chat Invitations</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e802 ">Send Contextual Chat Invitations</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e806 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e810 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e814 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e818 ">N</td>

          </tr>
        </tbody>
      </table>

## Additional Features

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129639e1347"><strong>Setting Name</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129639e1351"><strong>V1</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129639e1355"><strong>V2</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129639e1359"><strong>In-App</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129639e1363"><strong>Custom Client</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e1347 d129639e1351 d129639e1355 d129639e1359 d129639e1363 "><strong>Settings</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Custom Lightning Types</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">N</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Agentforce Voice support</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">N</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">N</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e1347 d129639e1351 d129639e1355 d129639e1359 d129639e1363 "><strong>Data</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Sensitive Data Rules</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Storage on Conversation Platform</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">Y</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e1347 d129639e1351 d129639e1355 d129639e1359 d129639e1363 "><strong>Messaging
                Components</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Rich Links</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Questions with Static or Dynamic Options</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Time Selector</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">N</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Auto-Response (and Post-Chat Survey)</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Form</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">N</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Notification</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">N</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Authentication</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">N</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">N</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Payment</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">N</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">N</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Custom</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">N</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">N</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">N</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e1347 d129639e1351 d129639e1355 d129639e1359 d129639e1363 "><strong>Routing</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Escalation</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Flow-based routing support</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">Y</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e1347 d129639e1351 d129639e1355 d129639e1359 d129639e1363 "><strong>Other</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Omni Supervisor Monitoring</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Session Continuity Across Devices</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Accessibility <a href="https://www.salesforce.com/company/legal/508_accessibility/" target="_blank">VPAT</a></td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Right-to-left (RTL) language support in chat window</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">N</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d129639e1347 d129639e1351 d129639e1355 d129639e1359 d129639e1363 "><strong>APIs</strong></td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Context Events API</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">N</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">N</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">REST API</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">User Verification API</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Show/Hide Chat Button API</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">N/A</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Hidden Pre-Chat API</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Populate Pre-Chat Form Fields API</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">Y</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Auto-Responses API</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">N/A</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Launch Chat API</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">N/A</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Send Message API</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">Y</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">N/A</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1347 ">Inline Mode</td>

            <td data-label="V1" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1351 ">N</td>

            <td data-label="V2" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1355 ">Y</td>

            <td data-label="In-App" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1359 ">N/A</td>

            <td data-label="Custom Client" class="slds-cell-wrap" style="vertical-align:top;" headers="d129639e1363 ">N/A</td>

          </tr>
        </tbody>
      </table>