---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 888388209d05651a65e241d9b77de29fa424e2c6610a594268414574bcd6c8c1
title: Create New Profile Attributes (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_new_profile_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_new_profile_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 078ea2c9867a81f7beb2a75ee7b58bc50c1bc9bde8268c656500b4bd42c39b63
description: For the managed package runtime, attributes act like tags that provide more information about the entity in the profile. Typically, Profile Attributes are used with Vlocity Intelligence and can use attribute assignment rules. Product attributes are used with Policy Product Management.
products:
  - Omnistudio
release: "264"
---
# Create New Profile Attributes (Managed Package)

For the managed package runtime, attributes act like tags that provide more information about the entity in the profile. Typically, Profile Attributes are used with Vlocity Intelligence and can use attribute assignment rules. Product attributes are used with Policy Product Management.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The type of attribute is defined at the category level. You must have an existing Attribute Category to add the new attributes to. See [Create New Profile Attribute Categories (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_new_profile_attribute_categories.htm&release=264.0.0&type=5 "For the managed package runtime, the type of attribute is defined at the Attribute Category level. Attributes Categories must created before you can add attributes to the category. Typically, Profile Attributes are used with Vlocity Intelligence and can be automatically assigned (see ).").

To add an attribute to a category:

1. On the Vlocity Attribute Categories tab, display all attributes.
2. Click the category to which you want to add the attribute.
3. To create the attribute, go to the platform-appropriate page or dialog box, as follows:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104217e82">
                  <p style="margin-bottom:0;">If you're using</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104217e88">
                  <p style="margin-bottom:0;">Do this</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If you're using" class="slds-cell-wrap" style="vertical-align:top;" headers="d104217e82 ">
                  <p style="margin-bottom:0;">Salesforce Lightning Experience</p>
                </td>

                <td data-label="Do this" class="slds-cell-wrap" style="vertical-align:top;" headers="d104217e88 ">
                  <ol>
                    <li>
                      <p>Click <strong class="uicontrol">Related</strong>.</p>
                    </li>

                    <li>
                      <p>Click <strong class="uicontrol">Attributes</strong>.</p>
                    </li>

                    <li>
                      <p>Click <strong class="uicontrol">New</strong>.</p>
                    </li>

                  </ol>
                </td>

              </tr>
              <tr class="">
                <td data-label="If you're using" class="slds-cell-wrap" style="vertical-align:top;" headers="d104217e82 ">
                  <p style="margin-bottom:0;">Salesforce Classic (Aloha)</p>
                </td>

                <td data-label="Do this" class="slds-cell-wrap" style="vertical-align:top;" headers="d104217e88 ">
                  <p style="margin-bottom:0;">In the <strong class="uicontrol">Attributes</strong> related list, click
                    <strong class="uicontrol">New Vlocity Attribute</strong>.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
4. In the Attributes section, click **+Add New Attribute**.
5. Enter the following information:
    
    - In the **Name** field, enter a name for the attribute.
    - In the **Code** field, enter a unique code for the attribute. Omnistudio Data Mappers use the code instead of the name.
    - Select **Filterable** to enable filtering on this attribute in the housing listing.
    - Select **Configurable** to enable the user to configure the attribute.
    - Select **Cloneable** to enable the user to clone the attribute.
    - Select **Active** to activate the attribute.
    - Select **Private** to make the attribute visible only to the attribute's owner.
6. After the new attribute is created, you can add assignment rules by clicking **+Add New Assignment Rules**.