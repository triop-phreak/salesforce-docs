---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e9cd426d2beaf645ffd7a952d55908dec682a47ef85c020f461d9fd1bf8b6e8
title: Create Data Transforms for the Data Lake Objects (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_create_data_transforms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_create_data_transforms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77412dd5867f4f7bb523caeb81b647bca19d5f216df155e7af55509e3d381c9e
description: A streaming data transform reads one record in a source data lake object, reshapes the record data, and writes one or more records to a target data lake object. The source and target objects must be different objects. A streaming data transform runs continuously as a streaming process, picking up new or changed data.
products:
  - Financial Services
release: "264"
---
# Create Data Transforms for the Data Lake Objects (Managed Package)

A streaming data transform reads one record in a source data lake object, reshapes the record data, and writes one or more records to a target data lake object. The source and target objects must be different objects. A streaming data transform runs continuously as a streaming process, picking up new or changed data.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d234939e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d234939e67 ">To use <samp class="parmname">Data 360</samp> for <span>Financial Services Cloud</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d234939e67 ">
              <p>Salesforce org: Financial Services Cloud Extension OR FSC Sales OR FSC
                Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

Use a streaming data transform to clean ingested data. Then, map the improved data to the data model. Transformed data is stored in data lake objects (DLOs) and then mapped to data model objects (DMOs).

1. In Data 360, click the **Data Transforms** tab.
2. Click **New**.
3. Select **Create from Data Kit** and click **Next**.
4. Select a Data Transform and click **Next**.
5. Enter the Data Transform Label and Data Transform API Name.
6. Select the Target Data Lake Object.
7. Enter the description.
8. Click **Next**.
9. In the Expression, replace <table> with the Data Stream Name.
10. Verify your SQL statement’s syntax by clicking **Check Syntax**.
    
    If a streaming data transform contains syntax errors or validation errors, such as incorrect API names for the source DLO and target DLOs, you can’t save it. These errors appear on the left side. Fix them before saving.
11. Save the transformation. Streaming data transforms are activated immediately when saved.
    
    You can’t change a streaming data transform after saving it. If you must change a streaming data transform, delete it and create another one.
12. Complete these steps to create the data transforms in the table.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important The record type ID for Assets and Liabilities is unique to your Salesforce org. In 2 of the data transforms, you must update the record type ID to match the record type ID in your Salesforce org.

- On the Party Financial Asset Data Transform SQL Query, update the Record Type ID: 012RN000000HEwSYAW to the Record Type Id for Assets from your Salesforce org.
- On the Party Financial Liability Data Transform SQL Query, update the Record Type ID: 012RN000000HEwSYAW to the Record Type Id for Liability from your Salesforce org.

    
| Data Transform Label | Data Transform API Name | Description | Target DLO | Data Stream Name |
| --- | --- | --- | --- | --- |
| Financial Account Balance Data Transform Part1 | Financial\_Account\_Balance\_Data\_Transform\_Part1 | Transform balance fields into Financial Account Balance DLO | Financial Account Balance DLO | Financial\_Account\_Data\_Stream\_\_dll |
| Financial Account Balance Data Transform Part2 | Financial\_Account\_Balance\_Data\_Transform\_Part2 | Transform balance fields into Financial Account Balance DLO | Financial Account Balance DLO | Financial\_Account\_Data\_Stream\_\_dll |
| Financial Account Limit Data Transform | Financial\_Account\_Limit\_Data\_Transform | Transform Financial Account limit fields into Financial Account Limit DLO | Financial Account Limit DLO | Financial\_Account\_Data\_Stream\_\_dll |
| Party Financial Asset Data Transform | Party\_Financial\_Asset\_Data\_Transform | Transform to segregate Asset from Assets and Liabilities | Party Financial Asset DLO | Assets\_and\_Liabilities\_Data\_Stream\_\_dll |
| Party Financial Liability Data Transform | Party\_Financial\_Liability\_Data\_Transform | Transform to segregate Liability from Assets and Liabilities | Party Financial Liability DLO | Assets\_and\_Liabilities\_Data\_Stream\_\_dll |
| Account B2B Data Transform | Account\_B2B\_Data\_Transform | Transform to segregate B2B Accounts from the rest | Account B2B DLO | Account\_Data\_Stream\_\_dll |
| Account B2C Data Transform | Account\_B2C\_Data\_Transform | Transform to segregate B2C Accounts from the rest | Account B2C DLO | Account\_Data\_Stream\_\_dll |
| Contact B2B Data Transform | Contact\_B2B\_Data\_Transform | Transform to segregate B2B Contacts from the rest | Contact B2B DLO | Contact\_Data\_Stream\_\_dll |

#### See Also

- [Streaming Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_overview.htm&type=5&language=en_US)