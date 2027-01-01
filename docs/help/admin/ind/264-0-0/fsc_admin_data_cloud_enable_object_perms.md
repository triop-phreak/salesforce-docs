---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12f58e80c78e39c77d2e1dc643c10171f7e7213a26b835bc1e9ce2e7a9e9564f
title: Enable Object and Field Permissions for Financial Services Cloud Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_enable_object_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_enable_object_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4df17a760b3d4cfeb1a1056797b3d519dc7df03f597ab68c978e07ff766a77fe
description: In your Salesforce org, add the View All Records and Read permissions to your Data 360 Salesforce Connector permission set to ingest Financial Services Cloud objects and fields into Data 360.
products:
  - Financial Services
release: "264"
---
# Enable Object and Field Permissions for Financial Services Cloud Objects

In your Salesforce org, add the View All Records and Read permissions to your Data 360 Salesforce Connector permission set to ingest Financial Services Cloud objects and fields into Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience. </p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>,
                <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62245e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62245e80 ">To set up <span>Data 360</span> for <span>Financial Services Cloud</span> standard
              objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62245e80 ">
              <p>Salesforce org: Financial Services Cloud Extension OR FSC Sales OR FSC
                Service</p>
              <p>AND</p>
              <p>Data Cloud for Financial Services Cloud Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Architect</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62245e80 ">To set up <span>Data 360</span> for <span>Financial Services Cloud</span> Managed
              Package</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62245e80 ">
              <p>Salesforce org: Financial Services Cloud Extension OR FSC Sales OR FSC
                Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Log in to the Salesforce org that contains the objects and fields that you want to ingest into Data 360.
2. From Salesforce Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
3. Select the **Data Cloud Salesforce Connector** permission set.
4. Update the system permissions for Person Life Event object.
    1. From Apps, select **System Permissions**.
    2. Click **Edit**.
    3. Select **Access Insurance Objects** and save your changes.
5. Update the system permissions for the Party Income and Party Expense object.
    1. From Apps, select **System Permissions**.
    2. Click **Edit**.
    3. Select **Plans and Goals User** and save your changes.
6. Update the Object Settings for the listed objects.
    1. In Permissions Sets, select **Data Cloud Salesforce Connector**.
    2. From Apps, select **Object Settings**.
    3. To ingest the data into Data 360, click the **Account** object.
    4. To change object permissions, click **Edit**.
    5. In Object Permissions, enable **Read** and **View All Records** permissions.
    6. In Field Permissions, enable **Read Access** for each field.
    7. Click **Save**.

- Account
- Assets And Liabilities
- Banker
- Branch Unit
- Branch Unit Related Record
- Card
- Case
- Contact
- Coverage Type
- Financial Account
- Financial Account Address
- Financial Account Balance
- Financial Account Transaction
- Financial Asset Portfolio Target Allocation
- Financial Plan
- Financial Account Role
- Financial Goal
- Financial Goal Party
- Financial Holding
- Lead
- Insurance Policy
- Party Financial Asset
- Party Financial Liability
- Party Expense
- Party Income
- Person Life Event
- Producers
- Record Alert
- Securities
- Topics

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important To use Data Governance features, grant permissions to the listed objects according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&language=en_US). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.

#### See Also

- [Salesforce CRM Permissions](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org.htm&language=en_US)