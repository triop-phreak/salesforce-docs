---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8c9ef496c3668af58a63b932d4ecc52202facd3a3f32baf691665bf4e32d75c
title: Create New Profile Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_create_new_profile_attributes_26588.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_create_new_profile_attributes_26588.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a04573f5afd77b6aeb2bbd1538cad91f139e3bf3ec746b5023a2dc02814ba60b
description: Attributes act like tags that provide more information about the entity in the profile. Typically, Profile Attributes are used with Vlocity Intelligence and can use attribute assignment rules.
products:
  - Communications Cloud
  - Media Cloud
  - Energy Utilities
release: "264"
---
# Create New Profile Attributes

Attributes act like tags that provide more information about the entity in the profile. Typically, Profile Attributes are used with Vlocity Intelligence and can use attribute assignment rules.

The type of attribute is defined at the category level. You must have an existing Attribute Category to add the new attributes to. See Create New Profile Attribute Categories.

To add an attribute to a category:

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d402188e44">
                  <p style="margin-bottom:0;">If you're using</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d402188e49">
                  <p style="margin-bottom:0;">Do this</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If you're using" class="slds-cell-wrap" style="vertical-align:top;" headers="d402188e44 ">
                  <p style="margin-bottom:0;">Salesforce Lightning Experience</p>
                </td>
                <td data-label="Do this" class="slds-cell-wrap" style="vertical-align:top;" headers="d402188e49 ">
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
                <td data-label="If you're using" class="slds-cell-wrap" style="vertical-align:top;" headers="d402188e44 ">
                  <p style="margin-bottom:0;">Salesforce Classic (Aloha)</p>
                </td>
                <td data-label="Do this" class="slds-cell-wrap" style="vertical-align:top;" headers="d402188e49 ">
                  <p style="margin-bottom:0;">In the <strong class="uicontrol">Attributes</strong> related
                    list, click <strong class="uicontrol">New Vlocity Attribute</strong>.</p>
                </td>
              </tr>
            </tbody>
          </table>
4. In the Attributes section, click **+Add New Attribute**.
5. Enter the following information:
    
    - In the **Name** field, enter a name for the attribute.
    - In the **Code** field, enter a unique code for the attribute. DataRaptors use the code instead of the name.
    - Select **Filterable** to enable filtering on this attribute in the housing listing.
    - Select **Configurable** to enable the user to configure the attribute.
    - Select **Cloneable** to enable the user to clone the attribute.
    - Select **Active** to activate the attribute.
    - Select **Private** to make the attribute visible only to the attribute's owner.
6. After the new attribute is created, you can add assignment rules by clicking **+Add New Assignment Rules**.