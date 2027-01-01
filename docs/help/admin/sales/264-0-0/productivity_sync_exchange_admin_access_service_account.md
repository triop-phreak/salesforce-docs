---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56f4aa66682b72beb02f194d51e6b5a278a1a4aef028c381de4d7d177022335c
title: Set Up Salesforce to Communicate with Microsoft® Exchange Using a Service Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/productivity_sync_exchange_admin_access_service_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.productivity_sync_exchange_admin_access_service_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c5d1b3b009c882aeb72a7878e1ba47d325f8f4d1f6810441fe21ed2a5883f04
description: After running the Remote Connectivity Analyzer, log in to Salesforce to enable Lightning Sync for Microsoft Exchange and provide your service account credentials.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Salesforce to Communicate with Microsoft® Exchange Using a Service Account

After running the Remote Connectivity Analyzer, log in to Salesforce to enable Lightning Sync for Microsoft Exchange and provide your service account credentials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95618e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95618e81 ">To access Lightning Sync setup in
              Salesforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95618e81 ">
              <p>Manage Users</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Manage Lightning Sync</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important

Starting in Winter ‘21, [Lightning Sync isn’t available](https://help.salesforce.com/apex/HTViewSolution?urlname=Lightning-Sync-End-of-Sale&language=en_US) to new Salesforce customers. Use Einstein Activity Capture to sync events, contacts, and emails between your connected account and Salesforce.

If you have Lightning Sync, use the [migration tool](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_parent.htm&type=5&language=en_US) to move to [Einstein Activity Capture](https://help.salesforce.com/articleView?id=einstein_sales_aac.htm&language=en_US) before Lightning Sync retires on January 28, 2028. Before you migrate, review [Compare Einstein Activity Capture and Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.email_integration_admin_eac_vs_lightning_sync.htm&language=en_US) to understand what to expect when you migrate.

If your org is exempt from migration because of a licensing issue or if your org doesn’t support Einstein Activity Capture, you won’t see the migration tool in Lightning Sync.

1. From Salesforce Setup, enter Sync in the Quick Find box, then select **Outlook Integration and Sync**.
2. Select **Let users sync contacts, events, or both between Microsoft Exchange and Salesforce** to enable Lightning Sync.
3. Click **Let users sync contacts, events, or both between Microsoft Exchange and Salesforce** to see additional setup steps.
4. Select **Service Account** as your preferred connection method.
5. Enter the service account user name you created in Exchange, including your company’s domain and top-level domain.
    
    For example, if you work for AW Computing, and the service account mailbox you’ve created is svcacct@awcomputing.com, enter your user name in either of these formats:
    
    - svcacct@awcomputing.com
    - awcomputing.com\\svcacct
    
    Some network configurations require one format rather than the other. If your first attempt to get Salesforce and Exchange to communicate is unsuccessful, try the other format.
6. Enter your service account password.
7. If your sales reps’ email domains are different than your service account domain, enter the additional domains in a comma-separated list. For example, if your service account is svcacct@awcomputing.com, but your reps’ email addresses are in the domain awcomputing.net, enter awcomputing.net as an additional domain so Lightning Sync can recognize it.
8. Click **Save**.

#### See Also

- [Service Account Connection for Microsoft Users](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_security_connection_svc_acct.htm&release=264.0.0&type=5 "The service account connection method is available for Lightning Sync users working on Microsoft® Exchange 2019, 2016, and 2013 and on Microsoft Office 365® (Exchange Online). For Exchange Online customers, the service account connection method is no longer available starting October 1, 2022.")