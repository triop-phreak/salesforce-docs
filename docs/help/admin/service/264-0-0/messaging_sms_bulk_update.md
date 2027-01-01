---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 915ba0b443527089ede15f588076871bd7313112beca8b9cf473e80fad9417e8
title: Update Messaging Channels in Bulk
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_sms_bulk_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_sms_bulk_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19bcb81b8577a49403aa76e12db8e339b7616d86f666ca1bcab5f32f81d31ed6
description: Streamline the process of updating multiple messaging channels by using a CSV file. With this feature, you can make bulk updates without manually updating each channel, saving you significant time and effort. Additionally, it helps you identify and resolve errors during the update process.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Update Messaging Channels in Bulk

Streamline the process of updating multiple messaging channels by using a CSV file. With this feature, you can make bulk updates without manually updating each channel, saving you significant time and effort. Additionally, it helps you identify and resolve errors during the update process.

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
              <a name="messaging_sms_bulk_update__d1152e822"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_sms_bulk_update__d1152e822" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d161747e98">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161747e98 ">To set up Messaging:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161747e98 ">Configure Messaging</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161747e98 ">To view channels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161747e98 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_important.png)

Important When you bulk update messaging channel settings, double-check for any errors in the CSV file. If you update a setting incorrectly, it can impact the service reps and customers using Messaging. Salesforce isn’t responsible for any errors that you make in your uploaded file.

- **[Considerations for Bulk Updating and Activating Messaging Channels](https://help.salesforce.com/s/articleView?id=service.messaging_bulk_update_considerations.htm&release=264.0.0&type=5)**  
    Before you update the settings, activate, and deactivate multiple enhanced Messaging channels, review important considerations.
- **[Columns in CSV File for Updating Messaging Channels in Bulk](https://help.salesforce.com/s/articleView?id=service.messaging_bulk_update_columns.htm&release=264.0.0&type=5)**  
    To bulk update enhanced messaging channels, download a CSV file from Salesforce, edit it, and then upload it in Setup. Review the guidance for each column in the file.

## Step 1: Download the Channel Settings CSV File

Download a CSV file containing the settings of your current messaging channels. After you download the file, you can edit it.

1. From Setup, in the Quick Find box, enter Messaging Settings and select **Messaging Settings**.
2. Click **Channel List**.
3. From **Channel Type**, select the type of channels that you want to update: All, Apple Messages for Business, Facebook Messenger, LINES, SMS, or WhatsApp.
    
    The CSV file will include all active enhanced channels of that type.
4. The File Type is set to CSV and can’t be changed.
5. Click **Download**to download the CSV file.

## Step 2: Edit Your CSV File

Edit the downloaded CSV file to update channel settings. After your file is ready, you upload it to Salesforce for the changes to be processed.

For help editing the CSV file, see:

- [Considerations for Bulk Updating and Activating Messaging Channels](https://help.salesforce.com/s/articleView?id=service.messaging_bulk_update_considerations.htm&release=264.0.0&type=5 "Before you update the settings, activate, and deactivate multiple enhanced Messaging channels, review important considerations.")
- [Columns in CSV File for Updating Messaging Channels in Bulk](https://help.salesforce.com/s/articleView?id=service.messaging_bulk_update_columns.htm&release=264.0.0&type=5 "To bulk update enhanced messaging channels, download a CSV file from Salesforce, edit it, and then upload it in Setup. Review the guidance for each column in the file.")

## Step 3: Upload Modified Channel Settings CSV File

Upload the CSV file containing your updated channel settings. Use only the downloaded CSV from the previous section to update and upload.

1. From Setup, in the Quick Find box, enter Messaging Settings and select **Messaging Settings**.
2. Click **Bulk Update**. Re-read the guidance and refer to the documentation. It's important that you understand and implement all guidance.
3. Click **Upload File** and select your CSV file.
4. Click **Submit** to upload the file.

Salesforce starts processing the file. After the processing is complete, you get an email with the number of records that have passed and failed. You can use the Error Description column in the CSV attached to the email to resolve the errors. After you fix the errors, use the downloaded CSV again to upload only the records that you resolved.