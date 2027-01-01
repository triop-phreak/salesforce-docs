---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9702073c7a29cec1d077ed260640b25d36b14638f70ab29b6852f002e82d51ef
title: Default Field Mapping for ACT!
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/default_field_mapping_for_act.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.default_field_mapping_for_act.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 119d1fc1a6649fd96f62d34b0dfd228ad3551d3befde9a2882e1a64eb2f3d9fb
description: ACT! fields map to Salesforce account and contact import fields during an individual data import.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Default Field Mapping for ACT!

ACT! fields map to Salesforce account and contact import fields during an individual data import.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr></tbody></table>

If an ACT! record contains more than one contact for the same company, the import wizard creates multiple contacts for one account.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74297e67">ACT! Field </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74297e70">Import Field </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Address 1</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">
              <p>Contact: <samp class="parmname">Mailing Address</samp> and</p>
              <p style="margin-bottom:0;">Account: <samp class="parmname">Billing
                  Address</samp></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Address 2</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">
              <p>Contact: <samp class="parmname">Mailing Address</samp> and</p>
              <p style="margin-bottom:0;">Account: <samp class="parmname">Billing
                  Address</samp></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Address 3</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">
              <p>Contact: <samp class="parmname">Mailing Address</samp> and</p>
              <p style="margin-bottom:0;">Account: <samp class="parmname">Billing
                  Address</samp></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Alt Phone</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Other Phone</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Alt Phone Ext.</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Other Phone Ext.</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Assistant </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Assistant's Name</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Asst. Phone </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Asst. Phone</samp>
            </td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Asst. Phone Ext. </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Asst. Phone Ext.</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">City</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">
              <p>Contact: <samp class="parmname">Mailing City</samp> and</p>
              <p style="margin-bottom:0;">Account: <samp class="parmname">Billing
                  City</samp></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Company</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Account: <samp class="parmname">Name</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Contact</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Full Name</samp>
            </td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Country</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">
              <p>Contact:<samp class="parmname"> Mailing Country</samp> and</p>
              <p style="margin-bottom:0;">Account: <samp class="parmname">Billing
                  Country</samp></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Department</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Department</samp>
            </td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <p>
                <samp class="parmname">E-mail Login</samp>
              </p>
              <p style="margin-bottom:0;">(The import wizard verifies this is a valid email
                address in the form: jsmith@acme.com)</p>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Email</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Fax</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">
              <p>Contact: <samp class="parmname">Fax</samp> and</p>
              <p style="margin-bottom:0;">Account: <samp class="parmname">Fax</samp></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Fax Ext.</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Business Fax Ext.</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">First Name </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">First Name</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Home Address 1</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Other Address 1</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Home Address 2</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Other Address 2</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Home Address 3</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Other Address 3</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Home City</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Other City</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Home Country</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Other Country</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Home Phone</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Home Phone</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Home State</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Other State</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Home Zip</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Other Postal Code</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">ID/Status</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Account: <samp class="parmname">Type</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Last Name</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Last Name</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Mobile Phone</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Mobile Phone</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Note </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Does not import</td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Phone</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">
              <p>Contact: <samp class="parmname">Phone</samp> and</p>
              <p style="margin-bottom:0;">Account:
                <samp class="parmname">Phone</samp>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Phone Ext.</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Business Phone Ext.</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Referred By</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Lead Source</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Revenue</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Account: <samp class="parmname">Annual Revenue</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">State</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">
              <p>Contact: <samp class="parmname">Mailing State</samp> and</p>
              <p style="margin-bottom:0;">Account: <samp class="parmname">Billing
                  State</samp></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Ticker Symbol </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Account: <samp class="parmname">Ticker Symbol </samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Title</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Contact: <samp class="parmname">Title</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Web Site </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">Account: <samp class="parmname">Website</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">Zip</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">
              <p>Contact: <samp class="parmname">Mailing Postal Code</samp></p>
              <p style="margin-bottom:0;">Account: <samp class="parmname">Billing Postal
                  Code</samp></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">2nd Contact </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">2nd Contact: <samp class="parmname">Name</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">2nd Phone </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">2nd Contact: <samp class="parmname">Phone</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">2nd Phone Ext.</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">2nd Contact: <samp class="parmname">Phone Ext.</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">2nd Title </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">2nd Contact: <samp class="parmname">Title</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">3rd Contact </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">3rd Contact: <samp class="parmname">Name</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">3rd Phone </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">3rd Contact: <samp class="parmname">Phone</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">3rd Phone Ext. </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">3rd Contact: <samp class="parmname">Phone Ext.</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 ">
              <samp class="parmname">3rd Title </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">3rd Contact: <samp class="parmname">Title</samp></td>

          </tr>
          <tr class="">
            <td data-label="ACT! Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e67 "><samp class="parmname">2nd Last Reach</samp>, <samp class="parmname">3rd Last Reach</samp>,
              <samp class="parmname">Asst. Title</samp>, <samp class="parmname">Last Attempt</samp>, <samp class="parmname">Last
                Meeting</samp>, <samp class="parmname">Last Reach</samp>, <samp class="parmname">Last Results</samp>,
              <samp class="parmname">Letter Date</samp>, <samp class="parmname">Pager</samp>, <samp class="parmname">Spouse</samp>,
              <samp class="parmname">User 1-15</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74297e70 ">
              <p>Contact: <samp class="parmname">Note</samp> or Account: <samp class="parmname">Note</samp></p>
              <p style="margin-bottom:0;">(In
                Professional, Enterprise, Unlimited, Performance, and Developer Edition organizations, you
                specify which fields import into a single contact or account note; separate notes are not
                created for each ACT! field.)</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Create Export Files for Import Wizards](https://help.salesforce.com/s/articleView?id=xcloud.import_export.htm&release=264.0.0&type=5 "Before you can import data into Salesforce, use your existing software to create a data export file.")
- [Prepare Your Data for Import](https://help.salesforce.com/s/articleView?id=xcloud.import_prepare.htm&release=264.0.0&type=5 "After exporting your data from Salesforce or your existing application, prepare your data before importing it.")