---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1cf44e609062f2ab30ce72b1fe18f7e5af22548c796e3c721302a190bb2586a
title: Set Up Data Cloud for Connected Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_dcv_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_dcv_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0fdaed3c5a5deb834711ba779eca8a2b2d77323b835fb5d2a51b895f7ad0311
description: Complete the basic setup required to model, store, and use asset data in Data Cloud. You must set up Data Cloud, enable the required features, connect Data Cloud to your Salesforce CRM org, and configure the security permissions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Data Cloud for Connected Assets

Complete the basic setup required to model, store, and use asset data in Data Cloud. You must set up Data Cloud, enable the required features, connect Data Cloud to your Salesforce CRM org, and configure the security permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.ca_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Connected Assets features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4240e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4240e67 ">To use Data Cloud for your Salesforce org</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4240e67 ">
              <p>Salesforce org</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Review and complete all the steps mentioned in the Salesforce Data Cloud documentation.
    1. [Plan your Data Cloud Strategy](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm&type=5&language=en_US).
    2. [Manage Data Cloud Users](https://help.salesforce.com/s/articleView?id=sf.c360_a_setup_user_setup_tasks.htm&language=en_US&type=5).
    3. [Manage Access with Data Cloud Permission Sets](https://help.salesforce.com/s/articleView?id=sf.c360_a_setup_permission_sets.htm&language=en_US&type=5).
    4. [Manage Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&type=5&language=en_US).
    5. [Set Up the Salesforce CRM Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&type=5&language=en_US).
2. Enable the features required to model, store, and process data in Data Cloud.
    1. Go to **Data Cloud Setup**.
        
        If you don’t see this option, refresh your page, or log out and log back in with your admin credentials.
    2. To enable Data Cloud, click **Get Started**.
        
        Setup can take a few minutes.
3. Connect Data Cloud to your Salesforce CRM org.
    1. In Data Cloud, click **Data Cloud Setup**.
    2. In the Quick Find box, enter Salesforce CRM, and then click **Salesforce CRM**.
    3. Click **New**.
    4. To connect to the Salesforce org that has Data Cloud provisioned, click **Connect**.
    5. After you connect your Salesforce org, review the connection details.
        
        Your Salesforce org is now connected as a data source and data action target.
4. Verify the SSOT package version.
    1. From Setup, in the Quick Find box, find and select **Installed Packages**.
    2. Verify that the Salesforce Standard Data Model SSOT is version 1.40 or later.
        
        If the SSOT version is earlier than 1.29, contact your Salesforce account representative.
5. Set up object and field permissions
    1. Log in to the Salesforce org that contains the objects and fields that you want to ingest into Data Cloud.
    2. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    3. Find and select **Data Cloud Salesforce Connector Integration**.
    4. Click **System Permissions**.
    5. Click **Edit**.
    6. Find and select the other system permissions that you require for your use cases.
        
        You must enable the system permissions that allow access on all objects used for calculated insights and data streams.
    7. Save your changes.
    8. Click **Permission Set Overview**.
    9. Click **Object Settings**.
    10. Click the name of the object for which you want to give access.
    11. Click **Edit**.
    12. In Object Permissions, enable Read and View All Records permissions.
    13. In Field Permissions, enable Read Access for each field.
    14. Save your changes.
    15. Complete these steps for all objects that are used for data streams and calculated insights.