---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d93308a30e8c6d983f9aa28c1c1bb2955a7c9fc1570db8185cc71ca55d0b4b2
title: Add Payment Instrument Fields in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_add_payment_instrument_fields_to_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_add_payment_instrument_fields_to_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72456e7ef7f7ff2fcc1b3f602982c370c1202463e455ca97a394f18a1433969f
description: Add Payment Instrument fields to the page layouts. Include fields to obtain account holder and payment method details that are required to complete a transaction.
products:
  - Education Cloud
release: "264"
---
# Add Payment Instrument Fields in Education

Add Payment Instrument fields to the page layouts. Include fields to obtain account holder and payment method details that are required to complete a transaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68668e39">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d68668e39 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d68668e39 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions with Education Cloud</p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68668e88">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68668e91">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68668e88 ">To add the new Payment Instrument fields to page layouts:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68668e91 ">
            <p>Customize Application</p>
            <p>AND</p>
            <p>Modify All Data</p>
            <p>AND</p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
          </td>

        </tr>
      </tbody>
    </table>

Update the Gift Transaction and Gift Commitment Schedule Lightning page layouts to include the Payment Instrument fields.