---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2e007e9355486da02ece3f684df1dfb40aa15d76bab525b70b42be3942b9398
title: Create Attributes in the Product Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_attributes_in_the_product_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_attributes_in_the_product_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6607f8efe987088011359f67ca136b09d9834bb4a23d97f81577898b5d12a211
description: A product attribute is a characteristic that defines a particular product and affects a consumer's purchase decision. Attributes can include product characteristics.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Attributes in the Product Console

A product attribute is a characteristic that defines a particular product and affects a consumer's purchase decision. Attributes can include product characteristics.

To be compatible with the Summer ’17 release and later, you must create product attributes only through Vlocity Product Console and never through the Salesforce Product tab.

1. In the Product Console, in the Foundation panel, click the plus icon next to Attributes.
2. Complete the following fields:
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    Certain fields appear after you click **Save**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200793e66">
                  <p style="margin-bottom:0;">Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200793e72">
                  <p style="margin-bottom:0;">Required?</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200793e78">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d200793e66 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d200793e72 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200793e78 ">
                  <p style="margin-bottom:0;">Names are used to identify attributes in search.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d200793e66 ">
                  <p style="margin-bottom:0;">Code</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d200793e72 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200793e78 ">
                  <p style="margin-bottom:0;">A unique code for the attribute. Typical naming convention for code is <kbd>ATT_</kbd>&lt;alphanumeric-value&gt;. For example, <kbd>ATT_10040</kbd>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d200793e66 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d200793e72 ">
                  <p style="margin-bottom:0;">No</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200793e78 ">
                  <p style="margin-bottom:0;">Descriptions help users identify the purpose of the attribute.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d200793e66 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d200793e72 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200793e78 ">
                  <p style="margin-bottom:0;">Activates the attribute.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d200793e66 ">
                  <p style="margin-bottom:0;">Attribute Category</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d200793e72 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200793e78 ">
                  <p style="margin-bottom:0;">Attributes are organized into predefined categories.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d200793e66 ">
                  <p style="margin-bottom:0;">Value Type</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d200793e72 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200793e78 ">
                  <p>Available values include:</p>
                  <ul>
                    <li>
                      <p>Currency</p>
                    </li>

                    <li>
                      <p>Percent</p>
                    </li>

                    <li>
                      <p>Text</p>
                    </li>

                    <li>
                      <p>Number</p>
                    </li>

                    <li>
                      <p>Checkbox</p>
                    </li>

                    <li>
                      <p>Date</p>
                    </li>

                    <li>
                      <p>Datetime</p>
                    </li>

                    <li>
                      <p>Picklist</p>
                    </li>

                    <li>
                      <p>Multi Picklist</p>
                    </li>

                  </ul>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> For attributes of type date, the attribute value must be entered in the standard date format "yyyy-MM-dd HH:mm:ss" in the local time zone.</div>
                    </div>
                  </div>
                </td>

              </tr>
            </tbody>
          </table>
3. If you selected the **Picklist** Value Type, select a previously created picklist.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)
    
    Important
    
    Picklist attribute values are stored as text, even if the picklist you select has another **Data Type**, such as **Number**. If you use a Picklist attribute in a Set Value or Set Default Value rule, verify that the rule expresses the attribute's data type as text for the Value to Set and in the rule's Expression box.
4. Click **Save**.
5. Click the **Applicable Objects** link.
6. Select checkbox next to **Product2 Object**.
7. Click **Save**.

[Create an Object Type](https://help.salesforce.com/s/articleView?id=ind.comms_create_an_object_type_in_the_product_console.htm&release=264.0.0&type=5 "A base object type that you create serves as a template that stores configuration of attributes, fields, and layouts. When you create object subtypes, they inherit configuration of the base object's layout, fields, and any attributes.").