---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e5bf8a1e843bb9a616c509fb28ea99039d366b3f0baabf4939278e8c78ca068
title: DocuSign Configuration Settings for Generic Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_docusign_configuration_settings_for_generic_documents.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_docusign_configuration_settings_for_generic_documents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ac92db80c3290a99cd82b23656a0d744f44cc6c5eea716d74faedaca44ecc26
description: Use this table to change any settings related to sending your generic documents for eSignature through DocuSign.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# DocuSign Configuration Settings for Generic Documents

Use this table to change any settings related to sending your generic documents for eSignature through DocuSign.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available for ​Salesforce Industries Communications, Media, and Energy Fall '20 users only.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

CLM supports sending large documents for eSignature with a file size of 7MB or less.

## Generic Envelope Custom Settings

The generic envelope uses the following custom settings that are also used by the contract envelopes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55924e59">
              <p style="margin-bottom:0;">Setting</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55924e65">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e59 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">DocuSignSystemUser</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e65 ">
              <p style="margin-bottom:0;">Stores integration user account used for sending requests to the
                DocuSign REST API.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e59 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">DocuSignAnchorTabSetting</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e65 ">
              <p style="margin-bottom:0;">Stores the tabs and their anchor information used in identifying
                the locations on the document where recipients will sign.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e59 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">DocuSignEnvelopeObjectSetting</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e65 ">
              <p style="margin-bottom:0;">Stores object-specific settings for envelope, recipient, and
                notification settings. See the following table for reminder and
                expiration settings.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e59 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">DocuSignCalloutConfigurationSetup</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e65 ">
              <p style="margin-bottom:0;">Stores additional settings to be used when making callouts to the
                DocuSign REST API.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e59 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">ContractManagementConfigurationSetup</strong> &gt;
                <strong class="uicontrol">ContractEnvelopesLastPollDate</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e65 ">
              <p style="margin-bottom:0;">Stores the date and time the last poll for envelope update was
                made.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Reminder and Expiration Settings for DocuSignEnvelopeObject

You can define these settings for custom objects and standard objects (opportunity, quote, order) in the custom setting **DocuSignEnvelopeObject**. Default values are defined for the standard objects.

![The DocuSign Envelope Object Settings under Custom Settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/docusignenvelopeobjectcustomsettingreminderexpiration.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55924e202">
              <p style="margin-bottom:0;">Setting</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55924e208">
              <p style="margin-bottom:0;">Description</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55924e214">
              <p style="margin-bottom:0;">Default Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e202 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">DocuSignAccountBrand</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e208 ">
              <p style="margin-bottom:0;">Name of the branding customization to use. Branding allows you to
                customize the look and feel of the envelope and the email that are sent
                for eSignatures.</p>
            </td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e214 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e202 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">DocuSignExpireAfter</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e208 ">
              <p style="margin-bottom:0;">An integer that specifies the number of days that a sent envelope
                remains active before it expires. A negative number in a response means
                that the envelope has already expired.</p>
            </td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e214 ">
              <p style="margin-bottom:0;">5</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e202 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">DocuSignExpireEnabled</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e208 ">
              <p style="margin-bottom:0;">When set to Yes, the envelope expires and is no longer available
                for signing after the specified number of days after it is sent. When
                set to No, the account default setting is used.</p>
            </td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e214 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e202 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">DocuSignExpireWarn</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e208 ">
              <p style="margin-bottom:0;">An integer that specifies the number of days before the envelope
                expires that an expiration warning email is sent to the recipient. If
                set to 0 (zero), no warning email is sent.</p>
            </td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e214 ">
              <p style="margin-bottom:0;">1</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e202 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">DocuSignReminderDelay</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e208 ">
              <p style="margin-bottom:0;">An integer that specifies the number of days after the recipient
                receives the envelope that reminder emails are sent to the
                recipient.</p>
            </td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e214 ">
              <p style="margin-bottom:0;">2</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e202 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">DocuSignReminderEnabled</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e208 ">
              <p style="margin-bottom:0;">When set to&nbsp;Yes, the envelope expires and is no longer available
                for signing after the specified number of days. When&nbsp;No, the account
                default setting is used.</p>
            </td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e214 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e202 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">DocuSignReminderFrequency</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e208 ">
              <p style="margin-bottom:0;">An integer that specifies the interval in days between reminder
                emails.</p>
            </td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e214 ">
              <p style="margin-bottom:0;">1</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e202 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">DocuSignUseAccountDefaultNotification</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e208 ">
              <p style="margin-bottom:0;">This setting indicates whether or not the Account defaults for
                notifications should be used on this envelope.</p>
            </td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d55924e214 ">
              <p style="margin-bottom:0;">No</p>
            </td>

          </tr>
        </tbody>
      </table>