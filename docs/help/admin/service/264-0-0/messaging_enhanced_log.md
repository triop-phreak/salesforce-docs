---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1fb9ebe63d076e52f9ccba394f939b528b428fa4193f9e5b6f45ac82c4c56e8
title: Troubleshoot Errors for Automated Messages in Enhanced Messaging Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_enhanced_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_enhanced_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 773cb7c288159811f52d4dfe35d88a26a6eaffae102105459852333b3cf9c5bc
description: If something goes wrong when a flow tries to send a message notification in an enhanced Messaging channel, review the Enhanced Messaging Log to find out what happened.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Troubleshoot Errors for Automated Messages in Enhanced Messaging Channels

If something goes wrong when a flow tries to send a message notification in an enhanced Messaging channel, review the Enhanced Messaging Log to find out what happened. 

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
              <a name="messaging_enhanced_log__d1265e728"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_enhanced_log__d1265e728" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
              WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced Apple Messages for
              Business, Enhanced LINE, and Bring Your Own Channel</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88284e77">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88284e77 ">To create messaging templates and view errors:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88284e77 ">Configure Messaging</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88284e77 ">To view channels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88284e77 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note

If the page fails to load, your admin must reload the page.

1. From Setup in Lightning Experience, enter Enhanced Messaging in the Quick Find box, and select **Enhanced Messaging Log**.
2. .
    
    ![Enhanced Messaging Log](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_enhanced_log.png)
3. To view an error’s details, click the down arrow in the error’s action menu and select **View**.