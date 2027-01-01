---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c21c8c28179723b580cc3b2f426996b3c4df1eba8c6c998f52e95099a157265d
title: Email Action Properties for Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_email_action_properties_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_email_action_properties_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06e178eec7f91be42b4b1b515958c8606a6c7796843adcf1a4407a6296a57f78
description: For the managed package runtime, these properties are unique to or function in a unique manner in Email Actions. An Email Action sends a specified email. You can specify all the email field values or use a Salesforce email template.
products:
  - Omnistudio
release: "264"
---
# Email Action Properties for Integration Procedures (Managed Package)

For the managed package runtime, these properties are unique to or function in a unique manner in Email Actions. An Email Action sends a specified email. You can specify all the email field values or use a Salesforce email template.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Many of the properties support either literal values or merge fields, which let you pass input or a value from another step.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d168043e50">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d168043e56">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e50 ">
              <p style="margin-bottom:0;">Use Template</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e56 ">
              <p style="margin-bottom:0;">If checked, uses a Salesforce email template. The property also determines
                which other properties are available.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e50 ">
              <p style="margin-bottom:0;">To Email Address List</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e56 ">
              <p>Specifies the recipients in the TO field of the email. Click
                <strong class="uicontrol">Add Recipient</strong> to add each email address.
                The property accepts a maximum of 100 addresses.
              </p>
              <p style="margin-bottom:0;">Supports merge fields. Available if Use Template isn't checked.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e50 ">
              <p style="margin-bottom:0;">CC Email Address List</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e56 ">
              <p>Specifies the recipients in the CC field of the email. Click
                <strong class="uicontrol">Add Recipient</strong> to add each email address.
                The property accepts a maximum of 25 addresses.
              </p>
              <p style="margin-bottom:0;">Supports merge fields. Available if Use Template isn't checked.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e50 ">
              <p style="margin-bottom:0;">BCC Email Address List</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e56 ">
              <p>Specifies the recipients in the BCC field of the email. Click
                <strong class="uicontrol">Add Recipient</strong> to add each email address.
                The property accepts a maximum of 25 addresses.
              </p>
              <p style="margin-bottom:0;">Supports merge fields. Available if Use Template isn't checked.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e50 ">
              <p style="margin-bottom:0;">Email Subject</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e56 ">
              <p>Specifies the subject line of the email.</p>
              <p style="margin-bottom:0;">Supports merge fields. Available if Use Template isn't checked.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e50 ">
              <p style="margin-bottom:0;">Email Body</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e56 ">
              <p>Specifies the body of the email.</p>
              <p style="margin-bottom:0;">Supports merge fields. Available if Use Template isn't checked.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e50 ">
              <p style="margin-bottom:0;">Set HTML Body</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e56 ">
              <p>Determines whether the Email Body is read as plain text (not checked)
                or HTML (checked).</p>
              <p style="margin-bottom:0;">Available if Use Template isn't checked.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e50 ">
              <p style="margin-bottom:0;">Org Wide Email Address</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e56 ">
              <p>Specifies the sender in the FROM field of the email. The address is
                assumed to represent the entire org. If not specified, the default
                sender is the user who invoked the Integration Procedure. See
                <a href="https://help.salesforce.com/articleView?id=orgwide_email.htm&amp;language=en_US" target="_blank">Organization-Wide Email Addresses</a>
                in Salesforce Help.
              </p>
              <p style="margin-bottom:0;">Supports merge fields. Always available.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e50 ">
              <p style="margin-bottom:0;">Select Email Template</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e56 ">
              <p>Specifies the Salesforce email template to use. Enter the sObject Id,
                then select the template from the dropdown list.</p>
              <p style="margin-bottom:0;">Available if Use Template is checked.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e50 ">
              <p style="margin-bottom:0;">Email Target Object Id</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e56 ">
              <p>Specifies the Id of a Contact, User, or Lead with an email address.</p>
              <p style="margin-bottom:0;">Available if Use Template is checked.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e50 ">
              <p style="margin-bottom:0;">What Id</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e56 ">
              <p>If you specify a Contact in the <strong class="uicontrol">Email Target Object
                  Id</strong> field, the property ensures that merge fields
                in the template contain the correct data. See the
                <a href="https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_sendemail.htm" target="_blank">Salesforce Email API documentation</a>
                for more information.
              </p>
              <p style="margin-bottom:0;">Available if Use Template is checked.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e50 ">
              <p style="margin-bottom:0;">Save As Activity</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e56 ">
              <p>Saves the email as an activity record on the recipient’s page in Salesforce
                if checked.</p>
              <p style="margin-bottom:0;">Available if Use Template is checked.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e50 ">
              <p style="margin-bottom:0;">Content Versions</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e56 ">
              <p>Specifies the Id of a ContentVersion sObject that is included as an attachment.</p>
              <p style="margin-bottom:0;">Always available.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e50 ">
              <p style="margin-bottom:0;">Select Document Attachments</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e56 ">
              <p>Specifies the Attachment sObjects to add to the email.</p>
              <p style="margin-bottom:0;">Always available.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e50 ">
              <p style="margin-bottom:0;">Attachment List</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168043e56 ">
              <p>Specifies a node in the JSON data that contains a list of attachment Ids.</p>
              <p style="margin-bottom:0;">Supports merge fields. Available if Use Template isn't checked.</p>
            </td>

          </tr>
        </tbody>
      </table>