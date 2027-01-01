---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d64ac56e23d798960b8553d97d680e025dd3cd1595d5ca6f82868ced33bb2b0
title: Connect Salesforce and Microsoft® Exchange Using an Exchange Service Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_admin_exch_connect_w_service_acct.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_exch_connect_w_service_acct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f7470624d32afa6c28738db05d05fa579e400e7067e5dae450a2a85c3d322bd
description: To connect Salesforce to your company’s Microsoft Exchange server using a service account, you and your Exchange administrator have to complete several steps, both from Salesforce and from your Exchange server.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Connect Salesforce and Microsoft® Exchange Using an Exchange Service Account

To connect Salesforce to your company’s Microsoft Exchange server using a service account, you and your Exchange administrator have to complete several steps, both from Salesforce and from your Exchange server.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d135862e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="lightning_sync_admin_exch_connect_w_service_acct__ex_sync_server_permission">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135862e81 ">To set up a service account to communicate with Lightning Sync:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135862e81 ">Administrative access to your company’s Exchange server</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135862e81 ">To access and edit Lightning Sync
              Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135862e81 ">Customize Application AND Manage Users AND Manage Lightning Sync</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important

Starting in Winter ‘21, [Lightning Sync isn’t available](https://help.salesforce.com/apex/HTViewSolution?urlname=Lightning-Sync-End-of-Sale&language=en_US) to new Salesforce customers. Use Einstein Activity Capture to sync events, contacts, and emails between your connected account and Salesforce.

If you have Lightning Sync, use the [migration tool](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_parent.htm&type=5&language=en_US) to move to [Einstein Activity Capture](https://help.salesforce.com/articleView?id=einstein_sales_aac.htm&language=en_US) before Lightning Sync retires on January 28, 2028. Before you migrate, review [Compare Einstein Activity Capture and Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.email_integration_admin_eac_vs_lightning_sync.htm&language=en_US) to understand what to expect when you migrate.

If your org is exempt from migration because of a licensing issue or if your org doesn’t support Einstein Activity Capture, you won’t see the migration tool in Lightning Sync.

1. **[Prepare Your Microsoft Exchange Server for Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.productivity_sync_exchange_admin_exchange_server_permission.htm&release=264.0.0&type=5)**  
    To set up Lightning Sync using the service account connection method, enable these settings on your Microsoft® Exchange server: Exchange Web Services, Exchange Autodiscover Service, and Basic or NTLM authentication.
2. **[Set Up a Microsoft Exchange Service Account to Communicate with Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_set_up_service_acct.htm&release=264.0.0&type=5)**  
    To set up Lightning Sync using a service account, create an Exchange service account with impersonation rights for the mailbox of each Lightning Sync user.
3. **[Run the Microsoft® Remote Connectivity Analyzer with Lightning Sync Parameters](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_connectivity_test.htm&release=264.0.0&type=5)**  
    Salesforce admins can run the Remote Connectivity Analyzer—the free web-based tool provided by Microsoft—to confirm whether Salesforce admins and their Exchange admins have set up Lightning Sync for Microsoft Exchange successfully. Or, admins can run the Remote Connectivity Analyzer if Lightning Sync for Microsoft Exchange was syncing reps’ items successfully, but suddenly stops. Use the parameters provided to run the test for Lightning Sync.
4. **[Set Up Salesforce to Communicate with Microsoft® Exchange Using a Service Account](https://help.salesforce.com/s/articleView?id=sales.productivity_sync_exchange_admin_access_service_account.htm&release=264.0.0&type=5)**  
    After running the Remote Connectivity Analyzer, log in to Salesforce to enable Lightning Sync for Microsoft Exchange and provide your service account credentials.

#### See Also

- [Service Account Connection for Microsoft Users](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_security_connection_svc_acct.htm&release=264.0.0&type=5 "The service account connection method is available for Lightning Sync users working on Microsoft® Exchange 2019, 2016, and 2013 and on Microsoft Office 365® (Exchange Online). For Exchange Online customers, the service account connection method is no longer available starting October 1, 2022.")