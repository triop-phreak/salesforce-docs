---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55d525fb33442e6b7a89a6fdc462296a3da1be6118f0b4498c4f249179616085
title: Transfer a Call
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_transfer_call.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_transfer_call.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 468ce6229fc9648e8abbe3abd0c184cc7c66ace85d20abcd45b6d023bf072880
description: Transfer calls to another rep or queue so customers are connected to the right person who can help.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Transfer a Call

Transfer calls to another rep or queue so customers are connected to the right person who can help.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55729e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55729e72 ">To make transfers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55729e72 ">
              <p>Agentforce Contact Center Rep (Salesforce Voice) permission set.</p>
              <p style="margin-bottom:0;">Learn how to view <a href="https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&amp;language=en_US" target="_blank">permissions in this permission set</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Make a Blind Transfer](https://help.salesforce.com/s/articleView?id=service.afcc_sv_transfer_call.htm&release=264.0.0&type=5)**  
    Transfer a call to another contact center rep, queue, or flow without giving context to the next rep.
- **[Make a Warm Transfer](https://help.salesforce.com/s/articleView?id=service.afcc_sv_transfer_call.htm&release=264.0.0&type=5)**  
    Transfer a call to another contact center rep, queue, or flow. Discuss the situation with another rep before connecting them with the customer, and then leave the call.

## Make a Blind Transfer

Transfer a call to another contact center rep, queue, or flow without giving context to the next rep.

1. While on a call, to immediately transfer the call without waiting for the next rep to join the call, click **Blind Transfer**.
2. Select another rep or queue and click **Call**. By default, the list shows only the available reps who can accept the call. To see all reps, change the filter to **Agent(All)**.

## Make a Warm Transfer

Transfer a call to another contact center rep, queue, or flow. Discuss the situation with another rep before connecting them with the customer, and then leave the call.

1. While on a call, click **New Call**.
2. To add another rep to the call, enter a rep or queue name or scroll through the list of transfer destinations to see who’s available.
3. Select a destination and then click **Call**. By default, the list shows only the available reps who can accept the call. To see all reps, change the filter to **Agent(All)**.After the second rep is connected, the **Merge** button is displayed on the Phone tab in the Omni-Channel utility.
4. Share necessary information with the second rep before combining the calls.
5. To swap between calls, resume the call with the customer. This puts the second rep on hold. To swap back, resume the call with the second rep.
    
    ![Click Resume in the call controls to resume conversation with the customer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_warmtransfer_resume.png)
6. To combine both calls into a single call, click Merge. Continue the call as needed with three participants.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
    
    Note Reps can’t mute or remove the customer in a call group.
7. To complete the warm transfer and exit the call, click **Leave Call**. You’re disconnected, but the call continues with the remaining participants.
8. To become available for new calls, close the voice call tab or click **All Done** in the After Conversation Work (ACW) component.