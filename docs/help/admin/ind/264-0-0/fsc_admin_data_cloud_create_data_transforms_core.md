---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c5395e728123da413b9958fbf7aeb021875d5762e9cd18d05c10010481c0641
title: Create Data Transforms for the Data Lake Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_create_data_transforms_core.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_create_data_transforms_core.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76d6bbf85917ac7bdbb59cc7907fe887de1d82ad9169a79bf871137f6eecaaf5
description: A streaming data transform reads one record in a source data lake object, reshapes the record data, and writes one or more records to a target data lake object. The source and target objects must be different objects. A streaming data transform runs continuously as a streaming process, picking up new or changed data.
products:
  - Financial Services
release: "264"
---
# Create Data Transforms for the Data Lake Objects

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d162063e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162063e69 ">To set up <span>Data 360</span> for <span>Financial Services Cloud</span> standard
              objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162063e69 ">
              <p>Salesforce org: Financial Services Cloud Extension OR FSC Sales OR FSC Service</p>
              <p>AND</p>
              <p>Data Cloud for Financial Services Cloud Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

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

    
| Data Transform Label | Data Transform API Name | Description | Target DLO | Data Stream Name |
| --- | --- | --- | --- | --- |
| Account B2B Data Transform | Account\_B2B\_Data\_Transform | Transform to segregate B2B Accounts from the rest. | Account B2B DLO | Account\_Data\_Stream\_\_dll |
| Account B2C Data Transform | Account\_B2C\_Data\_Transform | Transform to segregate B2C Accounts from the rest. | Account B2C DLO | Account\_Data\_Stream\_\_dll |
| Contact B2B Data Transform | Contact\_B2B\_Data\_Transform | Transform to segregate B2B Contacts from the rest. | Contact B2B DLO | Contact\_Data\_Stream\_\_dll |