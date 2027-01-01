---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 489fe8a85f388f952c93fafb79751f8c18795baae0b9e2e4baeb6503f630abde
title: Test the Connection Between Your Server and Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/exchange_sync_admin_connectivity_test_both.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_connectivity_test_both.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bb702f05dc7633ecc133496ff12cd7607e7a8df1348b757cb0ab9e408e5e7aa
description: Salesforce Admins setting up Lightning Sync for Microsoft® Exchange should run both the Lightning Sync connection test and the Microsoft Remote Connectivity Analyzer to test their connectivity between their servers and Salesforce. The tests differ slightly, so running both gives admins more information about the connection status. Admins setting up Lightning Sync for Google need only run the Lightning Sync connection test.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Test the Connection Between Your Server and Salesforce

Salesforce Admins setting up Lightning Sync for Microsoft® Exchange should run both the Lightning Sync connection test and the Microsoft Remote Connectivity Analyzer to test their connectivity between their servers and Salesforce. The tests differ slightly, so running both gives admins more information about the connection status. Admins setting up Lightning Sync for Google need only run the Lightning Sync connection test.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d146386e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146386e84 ">To get the necessary parameters to run the Microsoft Remote Connectivity
              Analyzer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146386e84 ">Administrative access to your company’s Microsoft® Exchange server</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146386e84 ">To run the Lightning Sync connection test:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146386e84 ">
              <p>Manage Users</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Manage Lightning Sync</p>
            </td>

          </tr>
        </tbody>
      </table>

Test your connection status to confirm whether you and your IT pros have set up Lightning Sync successfully. Or, run the connection tests if Lightning Sync was syncing successfully, but syncing suddenly stops for all reps in your Salesforce organization.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note The Microsoft Remote Connectivity Test and the Lightning Sync Connection Test check general connectivity between your email server and your Salesforce organization. If you want to test connectivity for only one (or a few) of your reps, check their sync statuses from Lightning Sync Status in Setup.

- [Run the Microsoft® Remote Connectivity Analyzer with Lightning Sync Parameters](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_connectivity_test.htm&release=264.0.0&type=5 "Salesforce admins can run the Remote Connectivity Analyzer—the free web-based tool provided by Microsoft—to confirm whether Salesforce admins and their Exchange admins have set up Lightning Sync for Microsoft Exchange successfully. Or, admins can run the Remote Connectivity Analyzer if Lightning Sync for Microsoft Exchange was syncing reps’ items successfully, but suddenly stops. Use the parameters provided to run the test for Lightning Sync.")
- [Run the Lightning Sync Connection Test for Microsoft® Exchange Users](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_connectivity_test_sfdc.htm&release=264.0.0&type=5 "Salesforce admins can run the Lightning Sync connection test to confirm whether admins and IT pros have set up Lightning Sync successfully. Or, run the connection test if Lightning Sync was syncing reps’ items successfully, but suddenly stops.")
- [Run the Lightning Sync Connection Test for Google Users](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_google_connectivity_test_sfdc.htm&release=264.0.0&type=5 "Run the Lightning Sync connection test to confirm whether you and your IT pros have set up Lightning Sync successfully. Or, run the connection test if Lightning Sync was syncing your reps’ items successfully, but suddenly stops.")