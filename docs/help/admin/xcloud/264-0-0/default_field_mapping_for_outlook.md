---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 362387cacab6dffa828dabb8aa13fb69fb5f767a179669c7b24c3bb15c22df71
title: Default Field Mapping for Outlook
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/default_field_mapping_for_outlook.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.default_field_mapping_for_outlook.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0658e7271cf13c0a6328c5251a2c092d6c367d67d2a85867dc4a50a86220c68a
description: Outlook fields map to Salesforce account and contact import fields during an individual data import.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Default Field Mapping for Outlook

Outlook fields map to Salesforce account and contact import fields during an individual data import.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200649e64">Outlook Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200649e67">Import Field</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Assistant’s Name </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Assistant’s Name</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Assistant’s Phone</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Asst Phone</samp>
            </td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Birthday</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Birthdate</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Business City </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">
              <p>Contact: <samp class="parmname">Mailing City</samp> and</p>
              <p style="margin-bottom:0;">Account: <samp class="parmname">Billing
                  City</samp></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Business Country </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">
              <p>Contact: <samp class="parmname">Mailing Country</samp> and</p>
              <p style="margin-bottom:0;">Account: <samp class="parmname">Billing
                  Country</samp></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Business Fax</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">
              <p>Contact: <samp class="parmname">Fax</samp> and</p>
              <p style="margin-bottom:0;">Account: <samp class="parmname">Fax</samp></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Business Phone </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Phone</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Business Postal Code </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">
              <p>Contact: <samp class="parmname">Mailing Postal Code</samp></p>
              <p style="margin-bottom:0;">Account: <samp class="parmname">Billing Postal
                  Code</samp></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Business Street </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">
              <p>Contact: <samp class="parmname">Mailing Address</samp> and</p>
              <p style="margin-bottom:0;">Account: <samp class="parmname">Billing
                  Address</samp></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Business Street 2</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">
              <p>Contact: <samp class="parmname">Mailing Address</samp> and</p>
              <p style="margin-bottom:0;">Account:<samp class="parmname"> Billing
                  Address</samp></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Business Street 3</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">
              <p>Contact: <samp class="parmname">Mailing Address</samp> and</p>
              <p style="margin-bottom:0;">Account: <samp class="parmname">Billing
                  Address</samp></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Company</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">
              <p>Account: <samp class="parmname">Account Name</samp> and</p>
              <p style="margin-bottom:0;">Contact:
                <samp class="parmname">Account</samp>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Company Main Phone</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Account: <samp class="parmname">Phone</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Department</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Department</samp>
            </td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <p>
                <samp class="parmname">E-mail</samp>
              </p>
              <p style="margin-bottom:0;">(The import wizard verifies this is a valid email address
                in the form: jsmith@acme.com)</p>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Email</samp>
            </td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">First Name</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">First Name</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Home City</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Other City</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Home Country</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Other Country</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Home Phone</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Home Phone</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Home Postal Code</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Other Postal Code</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Home Street</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Other Address</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Home Street 2</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Other Address</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Home Street 3</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Other Address</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Job Title </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Title</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Last Name </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Last Name</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Manager's Name </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">
              <p>Contact: <samp class="parmname">Reports To</samp></p>
              <p style="margin-bottom:0;">(In addition, if the name in this field does
                not match an existing contact, a new contact is created with the manager’s
                name.)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Mobile Phone</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Mobile Phone</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Notes </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Description</samp>
            </td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Other Phone</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Other Phone</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Referred By</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Lead Source</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Title </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Contact: <samp class="parmname">Salutation</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 ">
              <samp class="parmname">Web Page</samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">Account: <samp class="parmname">Website</samp></td>

          </tr>
          <tr class="">
            <td data-label="Outlook Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e64 "><samp class="parmname">Account</samp>, <samp class="parmname">Anniversary</samp>, <samp class="parmname">Billing
                Information</samp>, <samp class="parmname">Business Phone 2</samp>,
              <samp class="parmname">Callback</samp>, <samp class="parmname">Car Phone</samp>,
              <samp class="parmname">Categories</samp>, <samp class="parmname">Children, Directory Server</samp>,
              <samp class="parmname">E-mail 2</samp>, <samp class="parmname">E-mail 3</samp>, <samp class="parmname">Government ID
                Number</samp>, <samp class="parmname">Hobby</samp>, <samp class="parmname">Home Fax</samp>, <samp class="parmname">Home
                Phone 2</samp>, <samp class="parmname">Internet Free/Busy Address</samp>, <samp class="parmname">ISDN,
                Keywords</samp>, <samp class="parmname">Language</samp>, <samp class="parmname">Location</samp>,
              <samp class="parmname">Middle Name</samp>, <samp class="parmname">Mileage</samp>, <samp class="parmname">Office
                Location</samp>, <samp class="parmname">Organizational ID Number</samp>, <samp class="parmname">Other
                City</samp>, <samp class="parmname">Other Country</samp>, <samp class="parmname">Other Fax</samp>,
              <samp class="parmname">Other Postal Code</samp>, <samp class="parmname">Other State</samp>, <samp class="parmname">Other
                Street</samp>, <samp class="parmname">Other Street 2</samp>, <samp class="parmname">Other Street 3</samp>,
              <samp class="parmname">Pager</samp>, <samp class="parmname">PO Box</samp>, <samp class="parmname">Primary Phone</samp>,
              <samp class="parmname">Profession</samp>, <samp class="parmname">Radio Phone</samp>,
              <samp class="parmname">Spouse</samp>, <samp class="parmname">Suffix</samp>, <samp class="parmname">Telex</samp>,
              <samp class="parmname">TTY/TDD Phone</samp>, <samp class="parmname">User 1</samp>, <samp class="parmname">User
                2</samp>, <samp class="parmname">User 3</samp>, <samp class="parmname">User 4 </samp>
            </td>

            <td data-label="Import Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e67 ">
              <p>Contact: <samp class="parmname">Note</samp> or Account: <samp class="parmname">Note</samp></p>
              <p style="margin-bottom:0;">(In
                Professional, Enterprise, Unlimited, Performance, and Developer Edition organizations, you
                specify which fields import into a single contact or account note; separate notes are not
                created for each Outlook field.)</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Create Export Files for Import Wizards](https://help.salesforce.com/s/articleView?id=xcloud.import_export.htm&release=264.0.0&type=5 "Before you can import data into Salesforce, use your existing software to create a data export file.")
- [Prepare Your Data for Import](https://help.salesforce.com/s/articleView?id=xcloud.import_prepare.htm&release=264.0.0&type=5 "After exporting your data from Salesforce or your existing application, prepare your data before importing it.")