---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 277e66b5ee38989025719f5484cc4c9f4652478402f24e1f10d385b72c5a544f
title: DocuSign Envelope Action Properties for Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_docusign_envelope_action_properties_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_docusign_envelope_action_properties_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc2b3a7804f040f1989705180965d882a0bdb7dbd5c5b38cc9bf30fd1679eb4f
description: For the managed package runtime, these properties are unique to or function in a unique manner in DocuSign Envelope Actions. The DocuSign Envelope Action emails a set of documents for signing.
products:
  - Omnistudio
release: "264"
---
# DocuSign Envelope Action Properties for Integration Procedures (Managed Package)

For the managed package runtime, these properties are unique to or function in a unique manner in DocuSign Envelope Actions. The DocuSign Envelope Action emails a set of documents for signing.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d235067e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d235067e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d235067e46 ">
            <p style="margin-bottom:0;">DocuSign Templates</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d235067e52 ">
            <p style="margin-bottom:0;">Templates for the documents you want signed. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_preparing_a_docusign_template_for_omniscript.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, prepare DocuSign templates to receive data from Omniscripts or Integration Procedures. Retrieve those templates in Omnistudio. Then map Omniscript data to a template using a Data Mapper Transform.">Prepare a DocuSign Template and Omnistudio Data Mapper Transform for Omniscript Use (Managed Package)</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d235067e46 ">
            <p style="margin-bottom:0;">Recipients</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d235067e52 ">
            <p style="margin-bottom:0;">After you add a template, specify the Signer Name, Signer Email, and
              Template Role for each recipient. Signer Name and Signer Email support merge
              fields. Template roles are configured during template setup.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d235067e46 ">
            <p style="margin-bottom:0;">Email Subject</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d235067e52 ">
            <p style="margin-bottom:0;">Subject line for the email requesting signatures.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d235067e46 ">
            <p style="margin-bottom:0;">Email Body</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d235067e52 ">
            <p style="margin-bottom:0;">Body text for the email requesting signatures.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d235067e46 ">
            <p style="margin-bottom:0;">Date and Time Formats</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d235067e52 ">
            <p style="margin-bottom:0;">Specify the format for display of date and time values. (<a href="https://momentjs.com/docs/#/displaying/" target="_blank">More information</a>)</p>
          </td>

        </tr>
      </tbody>
    </table>