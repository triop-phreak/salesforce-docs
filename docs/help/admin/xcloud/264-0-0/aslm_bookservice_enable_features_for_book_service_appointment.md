---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da2373448db14c2e99997ba9673d10c07fb0cd35713cf8ed8393f55ef3aca650
title: Enable Features for Book Service Appointment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_bookservice_enable_features_for_book_service_appointment.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_bookservice_enable_features_for_book_service_appointment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea14fcd4fa78a4d5f3a75b71cb370a33f72bc1d05c7bb482663edd1cd4e64ed1
description: This procedure outlines how to turn on Asset Service Lifecycle Management and Field Service in Salesforce. You'll turn on settings, add permissions, turn on quotes, and install the Field Service Managed Package to manage assets and service appointments effectively.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable Features for Book Service Appointment

This procedure outlines how to turn on Asset Service Lifecycle Management and Field Service in Salesforce. You'll turn on settings, add permissions, turn on quotes, and install the Field Service Managed Package to manage assets and service appointments effectively.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31441e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31441e55 ">To enable service agent to use Book Service Appointment:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31441e55 ">Field Service Agent</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31441e55 ">To create service resource users for work allocation based on slots:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31441e55 ">Field Service Resource</td>
          </tr>
        </tbody>
      </table>

Create service agents, service territories, operating hours, service resources, and scheduling policies required for booking appointments. See [Set Up Service Territories, Operating Hours, and Shifts for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_set_up_territories_oh.htm&type=5&language=en_US).

If you need Field Service scheduling and optimization, create the appropriate Field Service permission sets. See [Create Field Service Permission Sets](https://help.salesforce.com/s/articleView?id=service.pfs_get_started.htm&type=5&language=en_US).

Service booking slots are listed in a paginated manner with a default range of seven days per page. You can modify the default value by using the slot-window-size-input flag. Pass the flag as an input parameter to the parent container, such as Omniscript, from which the component is launched.

In Field Service Settings, the maximum days are set to 10 by default. You can change this setting.

Ensure that configurations for Work Types, Products, Price Books and Price Book Entries, Warranty Terms, Asset Warranties, Service Contracts, Contract Line Items, and Entitlements are set up.

Verify that Accounts with associated Assets and Contacts that are essential for launching Work Order Estimation are available in your Org.

1. Turn on Enable Asset Service Lifecycle Management and add permissions.
    1. From Setup, in the Quick Find box, enter Asset Service Lifecycle Management Settings, and then select **Asset Service Lifecycle Management Settings**.
    2. Turn on **Enable Asset Service Lifecycle Management**.
2. Turn on Quotes Settings.
    1. From Setup, in the Quick Find box, enter Quotes Settings, and then select **Quotes Settings**.
    2. Select the **Enable Quotes** and the **Create Quotes Without a Related Opportunity** options, and then save your changes.
        
        The Page Layout Selection page appears.
    3. Select the **Opportunity Layout** and **Append to Users’ personal related list customization** options and then save your changes.
3. Turn on Field Service.
    1. From Setup, in the Quick Find box, enter Field Service Settings, and then select **Field Service Settings**.
    2. Turn on **Field Service**.
4. Install and set up Field Service Managed Package.
    1. Install the Field Service Managed Package from [Field Service Package Installation Hub](https://d36000000z1fneac.my.salesforce-sites.com/install).
    2. Configure the package based on your requirements. For more information, refer to [Salesforce Field Service](https://help.salesforce.com/s/articleView?id=service.fs_overview.htm&type=5&language=en_US).