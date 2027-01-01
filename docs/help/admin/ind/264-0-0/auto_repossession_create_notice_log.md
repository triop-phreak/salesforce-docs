---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f44997b8553233145d7d4f521016a5831ba8faf3045a1a2fe6fef1a79335299
title: Create a Repossession Notice Log
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_create_notice_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_create_notice_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4965cba8dd8097d6b4f425625fbf7b1b8caab4edd593935cc849b711832d1109
description: Log each repossession notice you send so you have a compliant record of what went out and when.
products:
  - Automotive
release: "264"
---
# Create a Repossession Notice Log

Log each repossession notice you send so you have a compliant record of what went out and when.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d134032e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134032e63 ">To create or edit a Repossession Notice Log:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134032e63 ">Industries Repossession Management, cloned with the Repossession Compliance
              Administrator system permission enabled</td>

          </tr>
        </tbody>
      </table>

To create or edit a Repossession Notice Log, you need the Repossession Compliance Administrator system permission, enabled on a clone of the Industries Repossession Management permission set. Before you create a repossession notice log, configure the repossession notice rules. See [Configure Repossession Notice Rules](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_configure_notice_rules.htm&type=5&language=en_US). Salesforce doesn't send the notice. You send it through your own delivery channel.

1. Send the notice through your own delivery channel.
2. From the App Launcher, open **Repossession Notice Logs**, and then click **New**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)
    
    Note There's no Repossession Notice Logs related list on the Collection Plan or Financial Account. So create the log from the Repossession Notice Logs tab, or from the Repossession Notice Logs related list on the related Repossession Notice Rule record.
3. On the New Repossession Notice Log form, set the Related Item to the Collection Plan or Financial Account, and select the Repossession Notice Rule the notice satisfies.
    
    The Repossession Notice Rule is required in practice. The milestone-creation flow fires only when it's populated, and the rule ties the log to the notice requirement it satisfies.
4. Select the Notice Type that matches the rule, and enter the Recipient, Delivery Channel, Delivery Status, and delivery confirmation timestamp.
5. Save the record.

The log is available for the compliance framework to match when a Repossession is created. See [Repossession Compliance Framework in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_compliance_framework.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Saving the log also drives milestone automation directly. If the log has a Repossession Notice Rule selected, saving it immediately triggers the milestone-creation flow. The flow calculates the milestone expiration deadline as the log's creation date plus the matched rule's expiration days. It then creates the corresponding Collection Plan Milestone or Financial Account Milestone. If you save the log without selecting a rule, no milestone is created and the expiration timer never starts. This automation runs only after you clone and activate the reference milestone-creation flow, so activate it during setup. See [Activate the Milestone Creation and Record Alert Flows for Repossession Notices](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_milestone_creation_flows.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Delivery Channel and Delivery Status on the notice log are dynamic picklists—add the values your business uses before creating logs. Also make sure every Notice Type value has a matching Milestone Type value on Collection Plan Milestone (and Financial Account Milestone). If it doesn't, saving the log fails with an INVALID\_OR\_NULL\_FOR\_RESTRICTED\_PICKLIST error when the milestone-creation flow runs.