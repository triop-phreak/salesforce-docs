---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5d4788a3bfdc10b1d9e20d4080127eaf9ef4b00203c906299d0783dc1baec69
title: Import Gift Entries to a Gift Batch by Using CSV Data Management for Industries Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_import_gift_entries_gift_batch_using_csv_data_management_industries.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_import_gift_entries_gift_batch_using_csv_data_management_industries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0e7f4847a2d5c87fe7a0503c32e2c6c674ce1c341460489aeb510ffd16bfe07
description: Import large volumes of donation data to Salesforce by using a gift batch and the CSV Data Management common component. CSV Data Management reduces manual data entry and the risk of errors by using CSV files to import data into Salesforce objects.
products:
  - Nonprofit
release: "264"
---
# Import Gift Entries to a Gift Batch by Using CSV Data Management for Industries Nonprofit

Import large volumes of donation data to Salesforce by using a gift batch and the CSV Data Management common component. CSV Data Management reduces manual data entry and the risk of errors by using CSV files to import data into Salesforce objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31969e40">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d31969e40 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d31969e40 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with Nonprofit Cloud
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31969e85">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31969e88">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31969e85 ">To use CSV Data Management:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d31969e88 ">
              <p>Basic CSV Data Import permission set
              </p>
              <p>OR</p>
              <p style="margin-bottom:0;"> Basic CSV Data Import User Permission
                system permission</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31969e85 ">To create and process a gift batch:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d31969e88 ">
              <p style="margin-bottom:0;">FundraisingAccess permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create a gift batch and copy the Batch ID value. See [Create a Gift Batch](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_create_gift_batch.htm&release=264.0.0&type=5 "Quickly add multiple gift entries that use the same set of fields by creating a gift batch and process the collection of gift entries together. Every gift batch has an associated template that defines a set of fields and their display order in a gift entry. Fundraising provides a default template, and you can create customized templates to meet your unique gift entry needs.").
2. Prepare your data for import. See [CSV File Readiness](https://help.salesforce.com/s/articleView?id=ind.prepare_csv_files.htm&type=5&language=en_US).
3. Add a Batch ID column to your CSV for import and paste the Batch ID value of your gift batch into every gift entry row in the import.
4. Import the gift entries by using CSV File Import. See [Import CSV Files](https://help.salesforce.com/s/articleView?id=ind.import_csv_file.htm&type=5&language=en_US).
5. Review and process the gift batch. See [Process a Gift Batch](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_process_gift_batch.htm&release=264.0.0&type=5 "Add gift entries to a gift batch to process them all at once. For a gift batch to process successfully, every gift entry must process without any errors.").

SEE ALSO

- [CSV Data Management](https://help.salesforce.com/s/articleView?id=ind.csv_file_import.htm&type=5&language=en_US)