---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7db5426096c4efbd5aee5647ece0183af71c5b8a54ad97f0e6b4eab2fa4f67e7
title: Enable File Sharing for Enhanced Messaging Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_file_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_file_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b059817190b59aecacbdbfc4c285de8237409b89f7fa52beeaa079ca5bf7bebc
description: To let service reps and bots share files with customers in enhanced Messaging channels and Enhanced Chat, configure your content delivery settings.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Enable File Sharing for Enhanced Messaging Channels

To let service reps and bots share files with customers in enhanced Messaging channels and Enhanced Chat, configure your content delivery settings.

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
              <a name="messaging_file_sharing__d270e728"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_file_sharing__d270e728" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100033e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e77 ">To enable content deliveries and public links:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e77 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e77 ">To create public links:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e77 ">Create Public Links</td>

          </tr>
        </tbody>
      </table>

1. In Setup, enter Content Deliveries in the Quick Find box, and then select **Content Deliveries and Public Links**.
2. In the first section, select the first two checkboxes.
3. In the password defaults section, select either the first or the second option. If password protection is required (the third option), service reps can’t send files in enhanced messaging channels.
    
    ![Content Deliveries and Public Links settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_link_settings.png)
4. Save your changes.
5. Verify that the Create Public Links user permission is assigned to any user who will share files.

If these settings aren’t configured correctly, service reps see an error message when they try to use the Attach action in the messaging window.