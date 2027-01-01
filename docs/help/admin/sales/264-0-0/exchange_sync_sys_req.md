---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11e0a9d3d5459465541f08aafa60755eb2d1b2f73e2968ad40cff946b4c27a54
title: Lightning Sync System Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/exchange_sync_sys_req.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.exchange_sync_sys_req.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5c261da8c2d8e4c01b2e7dfe0f71b0274a514476c6b71a44937cf876dd48605
description: Confirm that your Microsoft® Exchange-based server or Google Workspace account meet these system requirements before you set up your sales reps for Lightning Sync.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Lightning Sync System Requirements

Confirm that your Microsoft® Exchange-based server or Google Workspace account meet these system requirements before you set up your sales reps for Lightning Sync.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important

Starting in Winter ‘21, [Lightning Sync isn’t available](https://help.salesforce.com/apex/HTViewSolution?urlname=Lightning-Sync-End-of-Sale&language=en_US) to new Salesforce customers. Use Einstein Activity Capture to sync events, contacts, and emails between your connected account and Salesforce.

If you have Lightning Sync, use the [migration tool](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_parent.htm&type=5&language=en_US) to move to [Einstein Activity Capture](https://help.salesforce.com/articleView?id=einstein_sales_aac.htm&language=en_US) before Lightning Sync retires on January 28, 2028. Before you migrate, review [Compare Einstein Activity Capture and Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.email_integration_admin_eac_vs_lightning_sync.htm&language=en_US) to understand what to expect when you migrate.

If your org is exempt from migration because of a licensing issue or if your org doesn’t support Einstein Activity Capture, you won’t see the migration tool in Lightning Sync.

## Lightning Sync for Google

The service account connection method is available for companies working from Google Workspace. Einstein Activity Capture supports the Basic, Business, and Enterprise editions of Google Workspace.

## Lightning Sync for Microsoft Exchange

The service account and OAuth 2.0 connection method are available for companies working from Microsoft Exchange.

Lightning Sync doesn’t support hybrid Exchange server deployments that include both Exchange Online and on-premises Exchange servers. Syncing to even one of the servers in a hybrid deployment isn’t supported.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45903e129">Connection method</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45903e132">Supported servers</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45903e135">Required Settings</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Connection method" class="slds-cell-wrap" style="vertical-align:top;" headers="d45903e129 ">Exchange service account </td>

            <td data-label="Supported servers" class="slds-cell-wrap" style="vertical-align:top;" headers="d45903e132 ">
              <ul>
                <li>Office 365® Enterprise Editions with Exchange Online (Supported until Microsoft retires
                  Basic Authentication for Exchange Online in your tenant.)</li>

                <li>Exchange Server 2019</li>

                <li>Exchange Server 2016</li>

                <li>Exchange Server 2013 Service Pack 1</li>

              </ul>
            </td>

            <td data-label="Required Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d45903e135 ">
              <ul>
                <li>Exchange Web Services (EWS) on an SSL connection</li>

                <li>Exchange Autodiscover Service</li>

                <li>Either Basic Authentication or NTLM on both your Exchange server and your Autodiscover
                  server</li>

                <li>Encryption protocol TLS 1.1 or later</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Connection method" class="slds-cell-wrap" style="vertical-align:top;" headers="d45903e129 ">OAuth 2.0 for Exchange</td>

            <td data-label="Supported servers" class="slds-cell-wrap" style="vertical-align:top;" headers="d45903e132 ">Office 365® Enterprise Editions with Exchange Online. Lightning Sync only supports
              Office 365 tenants hosted on Microsoft Azure global infrastructure clouds. Azure national
              clouds aren’t supported.</td>

            <td data-label="Required Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d45903e135 ">No additional settings are required to connect using OAuth 2.0</td>

          </tr>
        </tbody>
      </table>