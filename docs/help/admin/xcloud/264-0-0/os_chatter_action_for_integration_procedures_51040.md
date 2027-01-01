---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8930f053b3b29a96c460fd5a7b3ca018ece33339f5ee9cf29cfca7c77e1d2332
title: Chatter Action for Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_chatter_action_for_integration_procedures_51040.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_chatter_action_for_integration_procedures_51040.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe132764d4bccd392a011d33ab1e4e57abaaa434892cbeb28dda10ca91f981fe
description: The Chatter Action creates a Chatter post and sends it to a Chatter feed.
products:
  - Omnistudio
release: "264"
---
# Chatter Action for Integration Procedures

The Chatter Action creates a Chatter post and sends it to a Chatter feed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

To obtain the Id for the Mentioned User Id, Subject Id, Image Id, or File Id, go to the object's record page and select the Id from the URL. To find the Id of a community, run a query (for example, `SELECT Id,Name FROM Network`) in the Developer Console.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57301e59">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57301e65">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d57301e59 ">
            <p style="margin-bottom:0;">Community Id</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57301e65 ">
            <p style="margin-bottom:0;">Id of the Community to which to post.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d57301e59 "><a name="os_chatter_action_for_integration_procedures_51040__ul_f4v_d4m_gcc"><!-- --></a>
            <ul id="os_chatter_action_for_integration_procedures_51040__ul_f4v_d4m_gcc">
              <li>User Id</li>

              <li>Mentioned User Id (If you’re using the designer on a managed package)</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57301e65 ">
            <p style="margin-bottom:0;">User Id to mention in the post. Can be a single value or a JSON list.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d57301e59 ">
            <p style="margin-bottom:0;">Markup Type</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57301e65 ">
            <p style="margin-bottom:0;">Leave blank or select <strong class="uicontrol">Bold</strong>, <strong class="uicontrol">Italic</strong>,
              or <strong class="uicontrol">Underline</strong> to determine the style of the
              <strong class="uicontrol">Text</strong> property.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d57301e59 ">
            <p style="margin-bottom:0;">Subject Id</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57301e65 ">
            <p style="margin-bottom:0;">(Required) Id of the object that has the Chatter feed. Can be any object that
              supports Chatter feeds, such as Account, Contact, User, or Group.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d57301e59 ">
            <p style="margin-bottom:0;">Image Id</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57301e65 ">
            <p style="margin-bottom:0;">Id of a File object to be used as an image for the post. Can be a single value or
              a JSON list.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d57301e59 "><a name="os_chatter_action_for_integration_procedures_51040__ul_zfy_f4m_gcc"><!-- --></a>
            <ul id="os_chatter_action_for_integration_procedures_51040__ul_zfy_f4m_gcc">
              <li>Uploaded File Id </li>

              <li>File Id (If you’re using the designer on a managed package)</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57301e65 ">
            <p style="margin-bottom:0;">Id of a File object to be included as an attachment to the post. Can be a single
              value or a JSON list.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d57301e59 ">
            <p style="margin-bottom:0;">Text</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57301e65 ">
            <p style="margin-bottom:0;">Text of the post. Can include merge fields and HTML markup.</p>
          </td>

        </tr>
      </tbody>
    </table>