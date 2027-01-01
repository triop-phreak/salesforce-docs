---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50fa6d81655c7eb883a9cc7fb078915d698937202e56268cc9a4509139902b58
title: Troubleshoot NPSP Data Importer Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_troubleshoot_di_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_troubleshoot_di_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40375ba7d3759710bb11bc1c43e067724744601403512646dd6b387ec1b7fc64
description: Learn how to find and fix NPSP Data Import errors.
products:
  - Nonprofit
release: "264"
---
# Troubleshoot NPSP Data Importer Errors

Learn how to find and fix NPSP Data Import errors.

- **[Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_troubleshoot_di_errors.htm&release=264.0.0&type=5)**  
    Understand why errors can occur when you use NPSP Data Importer.
- **[Error Examples](https://help.salesforce.com/s/articleView?id=sfdo.npsp_troubleshoot_di_errors.htm&release=264.0.0&type=5)**  
    There are many reasons why failures occur.
- **[View Data Import Wizard Errors](https://help.salesforce.com/s/articleView?id=sfdo.npsp_troubleshoot_di_errors.htm&release=264.0.0&type=5)**  
    When using the Data Import Wizard to import your data into NPSP, errors are captured in Bulk Data Load Jobs results files and error notification emails from Salesforce.
- **[View Failed NPSP Data Import Records](https://help.salesforce.com/s/articleView?id=sfdo.npsp_troubleshoot_di_errors.htm&release=264.0.0&type=5)**  
    You can find details about errors that occur during NPSP Data Importer processing on failed NPSP Data Import records. These errors aren't logged in the NPSP Error Log.
- **[Still Need Help?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_troubleshoot_di_errors.htm&release=264.0.0&type=5)**  
    Learn how to contact Salesforce Support.

## Overview

Understand why errors can occur when you use NPSP Data Importer.

Errors can occur when you enter data through Gift Entry or import spreadsheets using Data Import Wizard and NPSP Data Importer. Some required data might be missing, data can be improperly formatted, or maybe there are customizations in your org preventing the import from successfully processing. Despite the best efforts of you and your staff, your data import or data entry can sometimes fail.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note  Learn more about data clean up and preparing your spreadsheet for import in [Clean and Format Your Data](https://help.salesforce.com/s/articleview?id=sfdo.npsp_clean_format_data.htm).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Learn more about the NPSP Data Importer and Advanced Mapping in [How NPSP Data Importer Processes Data](https://help.salesforce.com/s/articleview?id=sfdo.npsp_how_di_works.htm).

Data import errors occur when:

- NPSP can't create NPSP Data Import records. When you use the Data Import Wizard to import data into the NPSP Data Import object, you'll see these errors in Bulk Data Load Jobs results files and error notification emails from Salesforce. Learn more in [Open the result file from Bulk Data Load Job page](https://help.salesforce.com/articleview?id=000333604&type=1&mode=1). When using Gift Entry, the error is reported on screen to the user.
- NPSP Data Importer can't create or update the target records (Accounts, Contacts, etc.). NPSP captures these errors in the Status and Failure Reason fields on as NPSP Data Import records. The NPSP Data Importer process can also partially fail, meaning that it creates some, but not all, NPSP records. Learn more in [View Failed NPSP Data Import Records](https://help.salesforce.com/s/articleView?id=sfdo.npsp_troubleshoot_di_errors.htm&release=264.0.0&type=5 "You can find details about errors that occur during NPSP Data Importer processing on failed NPSP Data Import records. These errors aren't logged in the NPSP Error Log.").

## Error Examples

There are many reasons why failures occur.

Let's look at some example errors and their causes:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:28.57142857142857%">
            <col style="width:28.57142857142857%">
            <col style="width:28.57142857142857%">
            <col style="width:14.285714285714285%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10936e179">Cause</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10936e181">Error Result</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10936e183">Error Location</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10936e185">Example Error Message</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e179 ">Validation rule on the NPSP Data Import object</td>
              <td data-label="Error Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e181 ">Salesforce couldn't create the NPSP Data Import record</td>
              <td data-label="Error Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e183 ">Bulk Data Load Jobs (when using the Data Import Wizard)</td>
              <td data-label="Example Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e185 ">FIELD_CUSTOM_VALIDATION_EXCEPTION, You must have a Mobile Phone for all Contacts processed through NPSP Data Import.: []</td>
            </tr>
            <tr class="">
              <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e179 ">Required custom field on the NPSP Data Import object</td>
              <td data-label="Error Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e181 ">Salesforce couldn't create the NPSP Data Import record</td>
              <td data-label="Error Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e183 ">Bulk Data Load Jobs (when using the Data Import Wizard)</td>
              <td data-label="Example Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e185 ">
                <p style="margin-bottom:0;">REQUIRED_FIELD_MISSING, Required fields are missing: [External Batch Number]: [External Batch Number]</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e179 ">Required field or validation rule on the NPSP Data Import object</td>
              <td data-label="Error Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e181 ">Salesforce couldn't create the NPSP Data Import record</td>
              <td data-label="Error Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e183 ">On screen when using Gift Entry</td>
              <td data-label="Example Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e185 ">,"DMLErrorFieldNameMapping":}Id not specified in an update call</td>
            </tr>
            <tr class="">
              <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e179 ">Improperly formatted email address</td>
              <td data-label="Error Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e181 ">Salesforce couldn't create the NPSP Data Import record</td>
              <td data-label="Error Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e183 ">Bulk Data Load Jobs (when using the Data Import Wizard)</td>
              <td data-label="Example Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e185 ">INVALID_EMAIL_ADDRESS:Contact1 Personal Email: invalid email address: importtest.org:npsp__Contact1_Personal_Email__c --</td>
            </tr>
            <tr class="">
              <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e179 ">Currency symbol included in Donation Amount</td>
              <td data-label="Error Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e181 ">Salesforce couldn't create the NPSP Data Import record</td>
              <td data-label="Error Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e183 ">Bulk Data Load Jobs (when using the Data Import Wizard)</td>
              <td data-label="Example Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e185 ">INVALID_FIELD:Failed to deserialize field at col 8. Due to, '$225.00' is not valid for the type xsd:double:npsp__Donation_Amount__c --</td>
            </tr>
            <tr class="">
              <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e179 ">Improperly formatted Donation Date</td>
              <td data-label="Error Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e181 ">Salesforce couldn't create the NPSP Data Import record</td>
              <td data-label="Error Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e183 ">Bulk Data Load Jobs (when using the Data Import Wizard)</td>
              <td data-label="Example Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e185 ">INVALID_FIELD:Failed to deserialize field at col 9. Due to, 'Jan 1st 2021' is not a valid value for the type xsd:date:npsp__Donation_Date__c --</td>
            </tr>
            <tr class="">
              <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e179 ">Invalid Id for Contact1 Imported</td>
              <td data-label="Error Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e181 ">Salesforce couldn't create the NPSP Data Import record</td>
              <td data-label="Error Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e183 ">Bulk Data Load Jobs (when using the Data Import Wizard)</td>
              <td data-label="Example Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e185 ">MALFORMED_ID:Contact1 Imported: id value of incorrect type: 0034u00002XHNRLXXX:npsp__Contact1Imported__c --</td>
            </tr>
            <tr class="">
              <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e179 ">Missing Contact1 Last Name</td>
              <td data-label="Error Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e181 ">Salesforce couldn't create the Contact record</td>
              <td data-label="Error Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e183 ">NPSP Data Import record</td>
              <td data-label="Example Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e185 ">You must specify Last Name.</td>
            </tr>
            <tr class="">
              <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e179 ">Before Insert trigger on the Opportunity object</td>
              <td data-label="Error Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e181 ">Salesforce couldn't create the Opportunity and Payment record</td>
              <td data-label="Error Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e183 ">NPSP Data Import record</td>
              <td data-label="Example Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e185 ">npsp.TDTM_Opportunity: execution of AfterInsert caused by: System.DmlException: Insert failed. First exception on row 0; first error: CANNOT_INSERT_UPDATE_ACTIVATE_ENTITY, oppProcesses: execution of AfterUpdate caused by: System.FinalException: Record is read-only (): [] (npsp)</td>
            </tr>
            <tr class="">
              <td data-label="Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e179 ">Required custom field on the Payment object</td>
              <td data-label="Error Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e181 ">Salesforce couldn't create the Payment record</td>
              <td data-label="Error Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e183 ">NPSP Data Import record (or on screen when using Gift Entry)</td>
              <td data-label="Example Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d10936e185 ">Required fields are missing:custom_phone</td>
            </tr>
          </tbody>
        </table>

## View Data Import Wizard Errors

When using the Data Import Wizard to import your data into NPSP, errors are captured in Bulk Data Load Jobs results files and error notification emails from Salesforce.

Learn more in [View Bulk Data Load Job Details](https://help.salesforce.com/articleview?id=xcloud.monitoring_async_api_jobs_details.htm&type=5) and [Open the result file from Bulk Data Load Job page](https://help.salesforce.com/articleview?id=000333604&type=1&mode=1).

## View Failed NPSP Data Import Records

You can find details about errors that occur during NPSP Data Importer processing on failed NPSP Data Import records. These errors aren't logged in the NPSP Error Log.

Failed NPSP Data Import records have a Status value of Failed. This status means that the NPSP Data Importer either completely or partially failed to process the record. Learn more about why the record failed in the record's Failure Information field.

### Create and Subscribe to a Failed NPSP Data Import Records Report

While you can view NPSP Data Import records individually and with list views, there's no built-in method for receiving notifications from NPSP when there are failed NPSP Data Import records. To receive notifications, create and subscribe to a custom report.

1. Click the **Reports** tab.
2. Click **New Report**.
3. Search for and select **NPSP Data Imports**.
4. Click **Continue**.
5. Click **Filters**.
6. Click **Show me**, select **All npsp data imports**, then click **Apply**.
7. In Add filter, search for and select **Status**.
8. Select **Failed** and click **Apply**.
9. Click **Outline**.
10. In Add column, search for and select **Failure Information**.
11. Add additional columns to include in the report.
12. Click **Save & Run**.
13. Enter a Report Name such as Failed Data Imports.
14. Choose a Folder where you'd like to store the report and click **Save**.
15. Next to Edit, click the arrow and select **Subscribe**.
16. Choose a Frequency (we recommend Daily) and a Time.
17. Save the report.

According to the frequency you chose, Salesforce sends an email with a report summary and a link to view the report.

### Analyze Failed NPSP Data Import Records

Let's look at a failed NPSP Data Import record in detail. In this example, a validation rule on the Payment object prevented NPSP Data Importer from creating or updating one or more records. But how can you tell which records?

![NPSP Data Importer record with a Status of Failed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/failed-di-record.png)

Within an NPSP Data Import record, you'll see Imported and Import Status fields for each record NPSP Data Importer tried to create or update. When NPSP Data Importer can't create or update a record, the Imported field is blank and the Import Status describes what happened.

![Payment Imported fields, with Payment Imported blank and Payment Import Status = Missing Batch Number.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/missing-payment.png)

Let's look at the Imported and Import Status fields to understand which records the NPSP Data Importer successfully processed.

  
| Field Name | Field Data | Result |
| --- | --- | --- |
| Contact1 Imported | Donor's Name | Successful - NPSP created the donor's Contact record. |
| Contact1 Import Status | Created | Successful - NPSP created the donor's Contact record. |
| Household Account Imported | Donor's Household Name | Successful - NPSP created the donor's Household Account. |
| Donation Imported | Donation Name | Successful - NPSP created the donation Opportunity record. |
| Donation Import Status | Created | Successful - NPSP created the donation Opportunity record. |
| Payment Imported | _Blank_ | Failure - NPSP couldn't create the donation Payment record. |
| Payment Imported Status | Missing Batch Number | Failure - NPSP couldn't create the donation Payment record. |

From this field data we can see that the donor's Contact, Household Account, and Opportunity records were created, but not the Payment record.

### Resolve a Failed NPSP Data Import

For this example, you could resolve the issue by disabling or adjusting the validation rule so that it doesn't execute when using Gift Entry or during data import. For more information see [Managing Validation Rules](https://help.salesforce.com/articleview?id=fields_managing_field_validation.htm&type=5).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_important.png)

Important Once the validation rule no longer prevents NPSP Data Importer from processing successfully, you must reprocess the previously failed NPSP Data Import records.

To reprocess failed NPSP Data Import records:

1. Open the App Launcher and click **NPSP Data Imports**.
2. Select the **Failed Data Imports** list view.
3. Click **Import All Data Import Records**. If you selected some records to import, click **Import Selected Data Import Records**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note Start Data Import reprocesses all failed Data Import records.
4. Click **Begin Data Import Process**.
5. When the data import process completes, you'll see the results including the number of records processed, imported, and failed. Click **Close** to return to the NPSP Data Import tab.

## Still Need Help?

Learn how to contact Salesforce Support.

If you’re still having problems with Gift Entry or data import, open a support case. See [How to Create a Case on Salesforce Help](https://help.salesforce.com/s/articleview?id=000393090&type=1).