---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7db9b3775bdd74d0cd42bbbd0a6e8bf3e2b1738cb9280235cd116ae2ce44fcb
title: Add Payment Instrument Fields in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_add_payment_instrument_fields_to_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_add_payment_instrument_fields_to_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76094cc235cee57abe48ef4c7253faa24a580be55673bb8a8ec905ce93606aad
description: Add Payment Instrument fields to the page layouts. Include fields to obtain account holder and payment method details that are required to complete a transaction.
products:
  - Nonprofit
release: "264"
---
# Add Payment Instrument Fields in Nonprofit

Add Payment Instrument fields to the page layouts. Include fields to obtain account holder and payment method details that are required to complete a transaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41743e39">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d41743e39 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d41743e39 ">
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41743e85">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41743e88">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41743e85 ">To add the new Payment Instrument fields to page layouts:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d41743e88 ">
            <p>Customize Application</p>
            <p>AND</p>
            <p>Modify All Data</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Fundraising_Admin permission set group</p>
          </td>

        </tr>
      </tbody>
    </table>

Update the Gift Transaction and Gift Commitment Schedule Lightning page layouts to include the Payment Instrument fields.