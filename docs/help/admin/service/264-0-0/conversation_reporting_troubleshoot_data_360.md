---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c95e119a819de70b84e963de317af981a27dd9d4d7f6c27982051ba87daccfd
title: Troubleshoot Conversation Event Reporting in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/conversation_reporting_troubleshoot_data_360.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.conversation_reporting_troubleshoot_data_360.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a985309bbc0a8ceae91d21f2f94c74e278b5ab448f02eb565cd14b5861274ab
description: Fix errors that can appear when you set up conversation event reporting in Data 360.
products:
  - Service Cloud
release: "264"
---
# Troubleshoot Conversation Event Reporting in Data 360

Fix errors that can appear when you set up conversation event reporting in Data 360.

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
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat and Enhanced Web Chat channels for Enterprise or Unlimited
              Edition </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced Apple
              Messages for Business, Enhanced LINE, and Bring Your Own Channel</td>

          </tr>
        </tbody>
      </table>

## Conversation Event Reporting Errors

 
| Error | Solution |
| --- | --- |
| A conversation data stream is missing. | Create the data streams again. Check that the org is a production org and that the Service Cloud Data Kit is installed. |
| A join returns no rows. | Check that both sides use the same ID format (UUID or Salesforce ID) and the same length (15 or 18 characters). Reach the session through the conversation. |
| An event appears more than once. | Make sure that the query includes the session time condition and the `ROW_NUMBER()` filter. |
| An event type filter returns nothing. | Copy the exact type name from the event types query. Type names are case-sensitive. |
| Column not found. | Data Lake Object field names are case-sensitive. Put them in double quotes with the exact capitalization. |
| The transform definition is rejected. | Use API version 69.0 or later. Put the SQL in `compiled_code`, put `outputDataObjects` next to `manifest`, and make sure that every SQL output column has a matching field. |
| The schedule request is rejected. | Use Hourly, Daily, or None as the frequency, and send only the fields shown in the schedule example. |
| The transform stays Pending. | The first run waits in the scheduling queue. Check the run history again after a few minutes. |
| The report type isn't listed. | Make sure that the Data Lake Object is mapped to the DMO and that you selected the Data Cloud category. |
| The report is missing recent events. | The report shows data as of the transform's last run. Check the run history, and make sure that the transform runs after the data streams refresh. |