---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e0fbf283aa108b333010a987aaf84e8221259d914a4fed761504a9d0054715f
title: Send a Message from a List View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_qs_from_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_from_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a27ab9719249214b75ebb203e698ba89665de512fe0765fc7e589e400d1da984
description: Send a single message to up to 75 individuals at once from a contact or lead list view.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Send a Message from a List View

Send a single message to up to 75 individuals at once from a contact or lead list view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10929e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10929e38 ">To use Quick Send:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10929e38 ">DM Administrator License permission set and Administrator permission (mcdm_15
              namespace) or DMStandard License permission set and Standard permission (mcdm_15 namespace)
              is required.</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, navigate to a contact or lead list view. All recipients that fit the specified filter criteria appear.
2. Select at least one recipient.
3. Select the Send Quick Send Message quick action.
4. Select a business unit.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note Your organization determines the business units you can access, so it's possible you don't see this option.
5. Select a message type.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note Your organization determines the message types you can access, so it's possible you don't see this option.
6. Search for and select a message.
7. Click the pencil icon.
8. Optionally, customize the message.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note Your organization determines the content you can customize, so it's possible you can't modify some messages. You can still send the message.
9. To send the message, click Send.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note If your organization uses manual approvals, you could see a Submit button to click instead. Your message sends after it’s approved.

#### See Also

- [Send a Message from a Contact, Lead, or Person Account Record](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_send_message_with_quick_send.htm&release=264.0.0&type=5 "Send a single message to an individual from a contact, lead, or person account record.")
- [Send a Message from a Case](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_from_case.htm&release=264.0.0&type=5 "Send a single message to the primary contact or lead on a Case.")
- [Send a Message from a Quick Send Message Record](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_from_message_record.htm&release=264.0.0&type=5 "Send a single message to a single contact, lead, or person account from a Quick Send Message Record.")
- [Send a Message from an Opportunity Record](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_opportunity_record.htm&release=264.0.0&type=5 "Send a single message from an opportunity record.")