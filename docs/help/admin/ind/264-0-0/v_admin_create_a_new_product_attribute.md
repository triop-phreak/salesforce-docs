---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c5243e9898bf191ef7dd468b9a0da7046f827592937d1a38f0431e43a157ff0
title: Create a New Product Attribute
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_create_a_new_product_attribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_create_a_new_product_attribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5bc8fd93e9b3c1e7a46145a9c4529c3485f0a1c6d5092940867ed90693c8c4a
description: Product attributes further define products. For example, an iPhone might have attributes for model, color, storage capacity, and so on. You add attributes to attribute categories that you have previously defined.
products:
  - Communications Cloud
  - Media Cloud
  - Energy Utilities
release: "264"
---
# Create a New Product Attribute

Product attributes further define products. For example, an iPhone might have attributes for model, color, storage capacity, and so on. You add attributes to attribute categories that you have previously defined.

Before You Begin

Create an attribute category. See Create a New Product Attribute Category.

1. On the Vlocity Attribute Categories tab, display all attributes.
2. Click the category to which you want to add the attribute.
3. To create the new attribute, go to the platform-appropriate page or dialog box, as follows:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d193048e47">
                  <p style="margin-bottom:0;">If you're using</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d193048e52">
                  <p style="margin-bottom:0;">Do this</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If you're using" class="slds-cell-wrap" style="vertical-align:top;" headers="d193048e47 ">
                  <p style="margin-bottom:0;">Salesforce Lightning Experience</p>
                </td>
                <td data-label="Do this" class="slds-cell-wrap" style="vertical-align:top;" headers="d193048e52 ">
                  <ul>
                    <li>
                      <p>Click <strong class="uicontrol">Related</strong>.</p>
                    </li>
                    <li>
                      <p>Click <strong class="uicontrol">Attributes</strong>.</p>
                    </li>
                    <li>
                      <p>Click <strong class="uicontrol">New</strong>.</p>
                    </li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="If you're using" class="slds-cell-wrap" style="vertical-align:top;" headers="d193048e47 ">
                  <p style="margin-bottom:0;">Salesforce Classic (Aloha)</p>
                </td>
                <td data-label="Do this" class="slds-cell-wrap" style="vertical-align:top;" headers="d193048e52 ">
                  <p>In the <strong class="uicontrol">Attributes</strong> related
                    list, click <strong class="uicontrol">New Vlocity
                      Attribute</strong>.</p>
                  <div><a name="v_admin_create_a_new_product_attribute__uuid-d0968ee1-d0f5-d439-352f-14e0c3ba5062-en.jpg__d42e381398a1310"><!-- --></a><img style="width:500px;" id="v_admin_create_a_new_product_attribute__uuid-d0968ee1-d0f5-d439-352f-14e0c3ba5062-en.jpg__d42e381398a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_newvlocityattribute_purple.jpg" alt="Fields on the New Vlocity Attribute page are described in the next step."></div>
                </td>
              </tr>
            </tbody>
          </table>
4. Enter the following information:
    
    - **Name** is the attribute name.
    - **Code** is a unique code for the attribute. DataRaptors use the code instead of the name.
    - **Primary Attribute Category** is the category to which the attribute belongs.
    - **Active** indicates if the attribute is currently used.
    - **Filterable** indicates if customers can use the attribute to filter search results.
    - **Configurable** indicates if the attribute can be configured.
    - **Display Sequence** is the sequence in which the attribute should appear within the attribute category.
5. Click **Save**.
    
    ![The Vlocity Attribute Category page for Color lists Purple, Red, Orange, Yellow, and Green attributes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_attributecategory_color.jpg)