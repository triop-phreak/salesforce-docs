---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78e32e965aadc589eec31fa6ef30ffcb52d883b635280adc08bcd27081c03c79
title: Edit Data Lake Objects (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_edit_data_lake_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_edit_data_lake_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ae640ac75412d5d1acdd54faea733feda2d97f0bf21bf6a27a6291c329b48bd
description: Edit data lake objects (DLOs) that store transformed data and then map them to data model objects (DMOs). A data lake object is a container for the data brought into Data 360.
products:
  - Financial Services
release: "264"
---
# Edit Data Lake Objects (Managed Package)

Edit data lake objects (DLOs) that store transformed data and then map them to data model objects (DMOs). A data lake object is a container for the data brought into Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><span>Financial Services Cloud</span> is available in Lightning Experience. </p>
              <p style="margin-bottom:0;">Available in:
                <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111460e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111460e70 ">To use <span>Data 360</span> for <span>Financial Services Cloud</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111460e70 ">
              <p>Salesforce org: Financial Services Cloud Extension OR FSC Sales OR FSC
                Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. In Data 360, click the **Data Lake Objects** tab.
2. Click **New**, click **Choose From Data Kits**, and click **Next**.
3. Select a data space.
4. In the Name column, select a data lake object and click **Next**.
5. In the Data Lake Object Name and API Name fields, remove the word copy. The name and API name must match the table.
6. In Category, select **Profile**.
7. Click **Save**.
8. Repeat these steps for the remaining data lake objects.

  
| Data Lake Object Name | Data Lake Object API Name | Category |
| --- | --- | --- |
| Financial Account Balance DLO Part1 | Financial\_Account\_Balance\_DLO\_Part1 | Profile |
| Financial Account Balance DLO Part2 | Financial\_Account\_Balance\_DLO\_Part2 | Profile |
| Financial Account Limit DLO | Financial\_Account\_Limit\_DLO | Profile |
| Party Financial Asset DLO | Party\_Financial\_Asset\_DLO | Profile |
| Party Financial Liability DLO | Party\_Financial\_Liability\_DLO | Profile |
| Contact B2B DLO | Contact\_B2B\_DLO | Profile |
| Account B2B DLO | Account\_B2B\_DLO | Profile |
| Account B2C DLO | Account\_B2C\_DLO | Profile |