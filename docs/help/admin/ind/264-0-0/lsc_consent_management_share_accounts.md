---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ea3a1e083b28580f2f4d54994a9a6dabd25130923bbae25a16d5f3fc9372783
title: Share Accounts With Field Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_consent_management_share_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_share_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c0666b596ce586f1f791afb3f0fcc9d231936f9ddf1593b1de90f8c6978345a
description: Give users access to accounts so they can work with consent and related account data in Life Sciences Consent Management. Access to consent records depends on Account-Based Sharing and on territory alignment.
products:
  - Life Sciences
release: "264"
---
# Share Accounts With Field Users

Give users access to accounts so they can work with consent and related account data in Life Sciences Consent Management. Access to consent records depends on Account-Based Sharing and on territory alignment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d146602e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146602e66 ">To share accounts to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146602e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

We recommend turning on Account-Based Sharing to share Communication Subscription Consent and Communication Subscription Consent Compliance Snapshot records with field users. When you turn it on, users get the same access to these records that they have to the account the records are linked to. For example, a user who can view and edit an account can also view and edit the consent and snapshot records for that account. Salesforce doesn't create sharing records. To turn on Account-Based Sharing, see [Get Org Ready](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.").

If the consent trigger handlers are enabled, Salesforce can still create sharing records for these records based on Provider Account Territory Information records. See [Consent Management Trigger Handlers](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_trigger_handlers.htm&release=264.0.0&type=5 "Use trigger handlers to help automate common consent management processes.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If Account-Based Sharing is off, consent and snapshot records are private.

To give users in a territory access to accounts, complete these steps.

1. From Setup, in the Quick Find box, find and select **Territory Models**.
2. In the Territory setup page, click **Edit**.
3. In the Territory Edit page, for Account Access Level, select **Users in this territory can view and edit accounts assigned to this territory**.
4. Save your changes.