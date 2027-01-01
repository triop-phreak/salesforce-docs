---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf6f2f6f8db83ca2ef1a34b11b4073aed649049eadb39554d14d37a63e48bc53
title: Field Mapping for Other Data Sources and Organization Import
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/field_mapping_for_other_data_sources_and_organization_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.field_mapping_for_other_data_sources_and_organization_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 505190b7f7c88b98d1d3f5e19d026d1156d6bc3f80ba330a677fc8e52dc0e4e6
description: If you are importing accounts and contacts for an organization, or importing individual data from sources other than Outlook or ACT!, the Import Wizards map the fields as correctly as possible.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Field Mapping for Other Data Sources and Organization Import

If you are importing accounts and contacts for an organization, or importing individual data from sources other than Outlook or ACT!, the Import Wizards map the fields as correctly as possible.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and
            Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>All</strong> Editions except <strong>Database.com</strong></p>
            <p style="margin-bottom:0;">Organization import not available in: <strong>Personal</strong> Edition, <strong>Database.com</strong></p>
          </td>

        </tr>
      </tbody>
    </table>

You must fine-tune the mapping before completing the import. Before importing your data, Salesforce recommends that you use Excel to label the columns in your import file with the labels listed below.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The default mappings listed below are offered as a guide for importing; they do not ensure 100% accuracy in mapping your data. You must fine-tune the mapping in the Import Wizards. Remember that you can map the same field multiple times if necessary—for example, for the account and contact address fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115383e81">Common Fields for Contacts and
            Accounts</th>
        </tr>
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d115383e87">Label for Your Import File</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d115383e90">Salesforce Field</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e81 d115383e87 ">
            <p>
              <samp class="parmname">Record Owner</samp>
            </p>
            <p style="margin-bottom:0;">(Note: For individual imports, this field is not
              necessary, since all data you import is automatically owned by you. In addition, when
              importing records by Salesforce record ID, this field is ignored.)</p>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e81 d115383e90 ">
            <p>Contact: <samp class="parmname">Contact Owner</samp> and</p>
            <p style="margin-bottom:0;">Account: <samp class="parmname">Account
                Owner</samp></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e81 d115383e87 ">
            <p>
              <samp class="parmname">Currency ISO Code</samp>
            </p>
            <p style="margin-bottom:0;">(Note: You can use this field only for
              organization imports in organizations that use multiple currencies. )</p>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e81 d115383e90 ">
            <p>Contact: <samp class="parmname">Contact Currency</samp> and</p>
            <p style="margin-bottom:0;">Account: <samp class="parmname">Account
                Currency</samp></p>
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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115383e156">Contact Fields</th>
        </tr>
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d115383e162">Label for Your Import File</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d115383e165">Salesforce Field</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Assistant</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Assistant</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Asst. Phone</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Asst. Phone</samp>
          </td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Asst. Phone Ext.</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Appended to Contact: <samp class="parmname">Asst. Phone</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Birthdate</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Birthdate</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Business Fax</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Fax</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Business Fax Ext.</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Appended to Contact: <samp class="parmname">Fax</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Business Phone</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Phone</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Business Phone Ext.</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Appended to Contact: <samp class="parmname">Phone</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Contact Description</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Description</samp>
          </td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <p>
              <samp class="parmname">Contact Full Name</samp>
              <em>or</em>
            </p>
            <p><samp class="parmname">First Name</samp> &amp; <samp class="parmname">Last Name</samp></p>
            <p style="margin-bottom:0;">(Note:
              When importing contact names, use either <samp class="parmname">Contact Full Name</samp> or
              <samp class="parmname">First Name</samp> and <samp class="parmname">Last Name</samp>, but not
              both.)
            </p>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">
            <p>Contact: <samp class="parmname">First Name</samp> and</p>
            <p style="margin-bottom:0;">Contact: <samp class="parmname">Last
                Name</samp></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <p>
              <samp class="parmname">Contact ID</samp>
            </p>
            <p style="margin-bottom:0;">(Note: Record IDs are case-sensitive and should not
              be changed.)</p>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Contact ID</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Contact Note</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Creates a note attached to the contact</td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Department</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Department</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <p>
              <samp class="parmname">E-mail Address</samp>
            </p>
            <p style="margin-bottom:0;">(Note: The import wizard verifies this is a valid
              email address in the form: jsmith@acme.com.)</p>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Email</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <p>
              <samp class="parmname">Email Opt Out</samp>
            </p>
            <p style="margin-bottom:0;">(Note: Use “1” to indicate that user
              opts out; use “0” to indicate that user wants emails.)</p>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Email Opt Out</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Home Phone</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Home Phone</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Home Phone Ext.</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Appended to Contact: <samp class="parmname">Home Phone</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Lead Source</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Lead Source</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Mailing City</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Mailing City</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Mailing Country</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Mailing Country</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Mailing Postal Code</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Mailing Address Zip/Postal Code</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Mailing State</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Mailing State/Province</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Mailing Street 1</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Mailing Address</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Mailing Street 2</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Mailing Address</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Mailing Street 3</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Mailing Address</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Mobile Phone</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Mobile</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Mobile Phone Ext.</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Appended to Contact: <samp class="parmname">Mobile</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Other City</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Other City</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Other Country</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Other Country</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Other Phone</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Other Phone</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Other Phone Ext.</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Appended to Contact: <samp class="parmname">Other Phone</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Other Postal Code</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Other Address Zip/Postal Code</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Other State</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Other State/Province</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Other Street 1</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Other Address</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Other Street 2</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Other Address</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Other Street 3</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Other Address</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <p>
              <samp class="parmname">Reports To</samp>
            </p>
            <p style="margin-bottom:0;">(Note: If the import wizard cannot find a contact
              that matches the name in this field, it will create a new contact using this value as the
              Contact: <samp class="parmname">First Name</samp> &amp; <samp class="parmname">Last Name</samp>.)</p>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Reports To</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Salutation</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Prefixed to Contact: <samp class="parmname">First Name</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">Title</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Title</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">2nd Contact</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Split into Contact: <samp class="parmname">First Name</samp> &amp; <samp class="parmname">Last
              Name</samp> for a second contact for the account</td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">2nd Phone</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Phone</samp> for a second contact for the account</td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">2nd Phone Ext.</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Appended to Contact: <samp class="parmname">Phone</samp> for a second contact for the
            account</td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">2nd Title</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Title</samp> for a second contact for the account</td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">3rd Contact</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Split into Contact: <samp class="parmname">First Name</samp> &amp; <samp class="parmname">Last
              Name</samp> for a third contact for the account</td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">3rd Phone</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Phone</samp> for a third contact for the account</td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">3rd Phone Ext.</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Appended to Contact: <samp class="parmname">Phone</samp> for a third contact for the
            account</td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e162 ">
            <samp class="parmname">3rd Title</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e156 d115383e165 ">Contact: <samp class="parmname">Title</samp> for a third contact for the account</td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115383e912">Account Fields</th>
        </tr>
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d115383e918">Label for Your Import File</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d115383e921">Salesforce Field</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Account Description</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Description</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <p>
              <samp class="parmname">Account Division</samp>
            </p>
            <p style="margin-bottom:0;">(Note: You do not need to specify this field if
              you choose to assign the division via the drop-down list on Step 1 of the import wizard. If
              you do not map this field or use the division drop-down list, the division is set to the
              record owner’s default division for each record.)</p>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Account Division</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Account Fax</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Fax</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Account Fax Ext.</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Appended to Account: <samp class="parmname">Fax</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <p>
              <samp class="parmname">Account ID</samp>
            </p>
            <p style="margin-bottom:0;">(Note: Record IDs are case-sensitive and should not
              be changed.)</p>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account:<samp class="parmname"> Account ID</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Account Name </samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">
            <p>Account: <samp class="parmname">Account Name</samp> and</p>
            <p style="margin-bottom:0;">Contact:
              <samp class="parmname">Account</samp>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Account Note</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Creates a note attached to the account</td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Account Number</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Account Number</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Account Phone</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Phone</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Account Phone Ext.</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Appended to Account: <samp class="parmname">Phone</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Account Site</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Account Site</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Account Type</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Type</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Billing City</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Billing City</samp>
          </td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Billing Country</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Billing Country</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Billing Postal Code</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Billing Zip/Postal Code</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Billing State</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Billing State/Province</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Billing Street 1</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Billing Address</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Billing Street 2</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Billing Address</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Billing Street 3</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Billing Address</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Employees</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Employees</samp>
          </td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Industry</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Industry</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Ownership</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Ownership</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <p>
              <samp class="parmname">Parent Account</samp>
            </p>
            <p style="margin-bottom:0;">(Note: If the import wizard cannot find an
              account that matches the parent account name, it will create a new account using this value
              as the <samp class="parmname">Account Name</samp>.)</p>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Parent Account</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <p>
              <samp class="parmname">Parent Account Site</samp>
            </p>
            <p style="margin-bottom:0;">(Note: Indicates the site value of
              <samp class="parmname">Parent Account</samp>.)
            </p>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">
            <p>Account: <samp class="parmname">Account Site</samp></p>
            <p style="margin-bottom:0;">(Note: Maps to the <samp class="parmname">Account
                Site</samp> field in the parent account.)</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Rating</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Rating</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Revenue</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Annual Revenue</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Shipping City</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Shipping City</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Shipping Country</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Shipping Country</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Shipping Postal Code</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Shipping Zip/Postal Code</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Shipping State</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Shipping State/Province</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Shipping Street 1</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Shipping Address</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Shipping Street 2</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Shipping Address</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Shipping Street 3</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Shipping Address</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">SIC Code</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">SIC Code</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Ticker Symbol</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Ticker Symbol</samp></td>

        </tr>
        <tr class="">
          <td data-label="Label for Your Import File" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e918 ">
            <samp class="parmname">Website</samp>
          </td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d115383e912 d115383e921 ">Account: <samp class="parmname">Website</samp></td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note If you include record types in your import file, the Import Wizard uses the record owner’s default record type when creating new records. For existing records, the Import Wizard does not update the record type field.

#### See Also

- [Prepare Your Data for Import](https://help.salesforce.com/s/articleView?id=xcloud.import_prepare.htm&release=264.0.0&type=5 "After exporting your data from Salesforce or your existing application, prepare your data before importing it.")