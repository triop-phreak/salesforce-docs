---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68f51fb930e0a06af8daea2fe3f0d86d34d03897a2d31f687535e406e8c26830
title: Assign a Communication Subscription to Business Units
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_bu_assign_a_communication_subscription.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_assign_a_communication_subscription.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a2ff85345e812bc00632518a1f31db6411eaaeae78562fd6c6c4683b3a0effc
description: When you create a communication subscription, you can assign it to either a single business unit or all business units. All existing subscriptions are assigned to all business units. A subscription’s business unit assignment determines which channels can be added to it and in which business units it can be used.
products:
  - Marketing
release: "264"
---
# Assign a Communication Subscription to Business Units

When you create a communication subscription, you can assign it to either a single business unit or all business units. All existing subscriptions are assigned to all business units. A subscription’s business unit assignment determines which channels can be added to it and in which business units it can be used.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d8249e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8249e69 ">To assign communication subscriptions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8249e69 ">Marketing Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the Consent page, select Subscriptions, and then click **New Subscription**.
    
    If Custom Preference Pages isn’t enabled by your admin, select Preference Pages and Subscriptions.
2. Select a scope for the subscription:
    
    1. **All Business Units**
    2. **Single Business Unit**: If you select this scope, select the business unit to assign to the subscription.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)
    
    Note You can’t edit the scope of a subscription after you create it.
3. Enter a name for the subscription, such as Product Updates.
4. Select at least one channel.
    
    If you assign a subscription to all business units, you can add any channel to that subscription. If you assign a subscription to a single business unit, you can add only channels that are assigned to that business unit.
5. If you selected SMS or WhatsApp as a channel, select at least one sender code or channel number.
6. Save your work.

If Custom Preference Pages is enabled by your admin, you can create custom preference pages for each channel type and assign it to either a single business unit or all business units. When assigning a custom preference page to a specific business unit, you can only select the business unit that’s associated with the CMS workspace of the preference page.