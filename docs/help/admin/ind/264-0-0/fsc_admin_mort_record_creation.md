---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f0a568e1ae96afea1f85178533c9fb6da5af554c03f11ab3e0ac118dcd7261e
title: Mortgage Record Creation Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_mort_record_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_mort_record_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ba7c6e94a3bc773e924a74fa5ed3dd245d2c61df41c3485afef171b2059c917
description: The Mortgage Settings define which records are created when you run the Create Financial Records process on a Residential Loan Application.
products:
  - Financial Services
release: "264"
---
# Mortgage Record Creation Settings

The Mortgage Settings define which records are created when you run the Create Financial Records process on a Residential Loan Application.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d249278e59">Setting</th>
        <th class="slds-cell-wrap" scope="col" id="d249278e62">Description</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Setting" headers="d249278e59">
          <strong class="uicontrol">Asset Record for New Home</strong>
        </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d249278e62">
          <p>Create an asset record from a loan application property record to represent
            the new home that was acquired. The new asset record includes the property
            value, and relates to the primary owner's account. </p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Setting" headers="d249278e59">
          <strong class="uicontrol">Liability Record for New Home</strong>
        </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d249278e62">
          <p>Create a liability record from a loan application property record to
            represent the new mortgage loan. The new liability record includes the
            mortgage loan amount, and relates to the primary owner's account.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Setting" headers="d249278e59">
          <strong class="uicontrol">Financial Account Record for New Mortgage</strong>
        </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d249278e62">
          <p>Create a financial account record that represents the mortgage loan. The new
            financial account record includes the interest rate, terms, and outstanding
            loan balance.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Setting" headers="d249278e59">
          <strong class="uicontrol">Financial Account Record for New Home</strong>
        </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d249278e62">
          <p>Create a financial account record from the loan application property to
            represent the new home. The new financial account record includes the
            property value, and relates to the primary owner's account.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Setting" headers="d249278e59">
          <strong class="uicontrol">Customer Property Record for New Home</strong>
        </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d249278e62">
          <p>Create a customer property record from a loan application property record to
            represent the new home. The new customer property record includes the
            property value and address, and relates to the primary owner's account.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Setting" headers="d249278e59">
          <strong class="uicontrol">Asset Records for Loan Application Assets</strong>
        </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d249278e62">
          <p>Create asset records from the assets listed in the loan application.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Setting" headers="d249278e59">
          <strong class="uicontrol">Financial Account Records for Loan Application Assets</strong>
        </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d249278e62">
          <p>Create financial account records from the assets listed in the loan
            application.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Setting" headers="d249278e59">
          <strong class="uicontrol">Liability Records for Loan Application Liabilities</strong>
        </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d249278e62">
          <p>Create liability records from the liabilities listed in the loan
            application.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Setting" headers="d249278e59">
          <strong class="uicontrol">Financial Account Records for Loan Application Liabilities</strong>
        </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d249278e62">
          <p>Create financial account records from the liabilities listed in the loan
            application</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Setting" headers="d249278e59">
          <strong class="uicontrol">Edit Residential Loan Application for Account Read-Only
            Users</strong>
        </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d249278e62">
          <p>Allow users to edit residential loan applications even if they have read-only
            access to accounts .</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Setting" headers="d249278e59">
          <strong class="uicontrol">Loan Applicant</strong>
        </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d249278e62">
          <p>Automatically generate a loan applicant record for a new residential loan
            application that’s associated with a person account.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Setting" headers="d249278e59">
          <strong class="uicontrol">Loan Applicant Addresses</strong>
        </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d249278e62">
          <p>Generate address records for the related account’s addresses. Only applies
            when also generating a loan applicant record.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Setting" headers="d249278e59">
          <strong class="uicontrol">Override Mortgage Custom Sharing with Standard Salesforce
            Sharing</strong>
        </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d249278e62">Use standard Salesforce sharing for residential loan applications and other
          mortgage objects. When this setting is turned on, access is no longer granted to
          a mortgage object from its account. The Edit Residential Loan Application for
          Account Read-Only Users setting is ignored.</td>
      </tr>
    </tbody></table>