---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed7ec673daf88fd5484e365f6f72b1f992c3e225f97d12411c8b695766334b82
title: Default Electronic Signature Envelope Configurations for Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_default_electronic_signature_envelope_configurations_for_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_default_electronic_signature_envelope_configurations_for_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7307b0e5d6e6800f96f40cacd7763611470e172ce20835f408fc0542a0983a2e
description: The Electronic Signature Envelope Config serves as a fallback for e-signature settings when the Contract Type Config doesn't define signature settings for a contract type.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Default Electronic Signature Envelope Configurations for Contracts

The Electronic Signature Envelope Config serves as a fallback for e-signature settings when the Contract Type Config doesn't define signature settings for a contract type.

No envelope config records exist by default. If your Contract Type Config settings don't include signature settings for a contract type, create an envelope config record using the values in this table as a reference. For standard and custom objects other than contracts, an envelope config is required.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:60%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22066e43">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22066e46">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22066e49">Default Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e43 ">Target Object Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e46 ">The name of the standard or custom object for which you are defining the envelope configurations.</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e49 ">Contract</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e43 ">Vendor</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e46 ">The application vendor you are using to send documents for e-signature.</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e49 ">DocuSign</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e43 ">Vendor Account Identifier</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e46 ">N/A</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e49 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e43 ">Expiration Enabled</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e46 ">
              <p>When set to Yes, the envelope expires and is no longer available for signing after the specified number of days after it is sent. When set to No, the account default setting is used. You can modify the expiration days as needed. You can configure an option to send signers an expiration warning. When an envelope expires, the status changes to Voided and it can no longer be viewed or signed by recipients.</p>
              <p style="margin-bottom:0;">The number of days before sending the expiration warning must be less than the number of days before the envelope expires.</p>
            </td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e49 ">Disabled</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e43 ">Expiration Period</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e46 ">The number of days that a sent envelope remains active before it expires. A negative number in response means that the envelope has already expired.</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e49 ">5</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e43 ">Expiration Warning Period</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e46 ">The number of days before the envelope expires that an expiration warning email is sent to the recipient. If set to 0 (zero), no warning email is sent.</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e49 ">1</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e43 ">Reminder Enabled</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e46 ">
              <p>When set to Yes, follow-up emails are sent to the signers automatically. You specify when and how often to send notifications. When set to No, no reminders are sent.</p>
              <p style="margin-bottom:0;">The number of days before sending the first reminder should be less than the number of days before the request expires.</p>
            </td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e49 ">Disabled</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e43 ">First Reminder Period</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e46 ">The number of days after which the first reminder is sent.</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e49 ">2</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e43 ">Reminder Interval Period</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e46 ">The frequency for sending reminders, i.e. how many days to wait between subsequent reminders.</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e49 ">1</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e43 ">Vendor Default Notification Enabled</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e46 ">
              <p>The setting indicates whether or not the defaults for notifications should be used on the envelope.</p>
              <p style="margin-bottom:0;">You will not be able to edit the Electronic Signature Envelope Config configurations while sending the envelope if this option is enabled.</p>
            </td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22066e49 ">Disabled</td>

          </tr>
        </tbody>
      </table>