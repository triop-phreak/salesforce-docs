---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4dc152e60eab6c0767f5341df075954bd25f4aca69e2398c26a89d098b76bdf2
title: Considerations for Bulk Updating and Activating Messaging Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_bulk_update_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_bulk_update_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2265c8a4e07e831ea9931748318f03aa364903d1f318adcefcac5e49df8ed7c
description: Before you update the settings, activate, and deactivate multiple enhanced Messaging channels, review important considerations.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Considerations for Bulk Updating and Activating Messaging Channels

Before you update the settings, activate, and deactivate multiple enhanced Messaging channels, review important considerations.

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
            <a name="messaging_bulk_update_considerations__d334e822"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_bulk_update_considerations__d334e822" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced Apple
            Messages for Business, and Enhanced LINE channels</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, and Bring Your
            Own Channel</td>

        </tr>
      </tbody>
    </table>

- You can use the bulk update feature to update native enhanced third-party messaging channels only: Facebook Messenger, WhatsApp, SMS, LINE, and Apple Messages for Business. You can’t use this method to update Bring Your Own Channel or Enhanced Chat.
- Use the bulk update method to edit preexisting channels. You can’t use it to create new channels.
- When working with the downloaded CSV file, don’t change the column order. Only modify setting values.
- Don’t modify columns A through F. Salesforce uses them for reference when processing your uploaded file.
- In the CSV, multiple rows can correspond to the same channel (identified by the Messaging Platform Key in column A). Each row can also represent a different language added to that channel. For example, if a channel has 10 languages, the downloaded CSV contains 10 rows with the same Messaging Platform Key, each corresponding to a different language. With these rows, you can manage consent-related settings for each language added to the channel.
- Make sure required [CSV column values](https://help.salesforce.com/s/articleView?id=service.messaging_bulk_update_columns.htm&release=264.0.0&type=5 "To bulk update enhanced messaging channels, download a CSV file from Salesforce, edit it, and then upload it in Setup. Review the guidance for each column in the file.") are filled correctly. Other fields can be field-dependent required. For example, Routing Configuration is required only if Routing Type is User. Read the column description carefully before making changes.
- You can update up to 2,000 records of preexisting channels only. If your downloaded CSV contains more than 2,000 records, create another CSV file for records beyond 2,000 records and upload it separately.
- After Salesforce processes the uploaded CSV, you receive an email that tells you which channels were updated successfully and which failed. Use the CSV file attached to the email to process the failed channel records. After resolving the errors, remove the Status and Description columns from the CSV file and upload it again.
- In the CSV, the New Activation Status column values can be either Y or N, where Y indicates that the messaging channel will be activated, and N indicates that the messaging channel will be deactivated on successful upload of the CSV file. Currently, this is valid only for Enhanced SMS channels.
- If a Messaging Platform Key has multiple rows, the Activation Status column must be the same for all of them.