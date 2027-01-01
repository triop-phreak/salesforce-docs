---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9ae90dd0615cf54e175621a55a0e6912c79049a9df19539c2442df8df0a1bed
title: Set Up Product Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_set_up_product_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_set_up_product_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ee80515e4147397a05686779e037809f04c34b3bcf6ea6b6e5192352e4b3cea
description: After creating attribute categories and attributes, you can apply those attributes to products. End users can find and filter products based on attribute values.
products:
  - Communications Cloud
  - Media Cloud
  - Energy Utilities
release: "264"
---
# Set Up Product Attributes

After creating attribute categories and attributes, you can apply those attributes to products. End users can find and filter products based on attribute values.

When setting up product attributes, you can select the **Customizable** checkbox. Doing so reveals more options. You can select the user interface element for the attribute.

The following table lists valid formats for product attributes. Based on the attribute settings, such as required, minimum, maximum, minimum length, and maximum length, some input elements will display standard error messages. For example, if an attribute is required, the input element may read "Please enter a value for this field."

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d283569e36">
              <p style="margin-bottom:0;">Attribute Format</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d283569e41">
              <p style="margin-bottom:0;">User Interface Elements</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d283569e46">
              <p style="margin-bottom:0;">Restrict Length or Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e36 ">
              <p style="margin-bottom:0;">Currency</p>
            </td>
            <td data-label="User Interface Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e41 ">
              <p style="margin-bottom:0;">Slider or single-value text box</p>
            </td>
            <td data-label="Restrict Length or Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e46 ">
              <p style="margin-bottom:0;">Value, Min and Max</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Attribute Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e36 ">
              <p style="margin-bottom:0;">Percent</p>
            </td>
            <td data-label="User Interface Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e41 ">
              <p style="margin-bottom:0;">Slider or single-value text box</p>
            </td>
            <td data-label="Restrict Length or Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e46 ">
              <p style="margin-bottom:0;">Value, Min and Max</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Attribute Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e36 ">
              <p style="margin-bottom:0;">Text</p>
            </td>
            <td data-label="User Interface Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e41 ">
              <p style="margin-bottom:0;">Text box or text area</p>
            </td>
            <td data-label="Restrict Length or Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e46 ">
              <p style="margin-bottom:0;">Length, Min Length and Max Length</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Attribute Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e36 ">
              <p style="margin-bottom:0;">Number</p>
            </td>
            <td data-label="User Interface Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e41 ">
              <p style="margin-bottom:0;">Slider or single-value text box</p>
            </td>
            <td data-label="Restrict Length or Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e46 ">
              <p style="margin-bottom:0;">Value, Min and Max</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Attribute Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e36 ">
              <p style="margin-bottom:0;">Checkbox</p>
            </td>
            <td data-label="User Interface Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e41 ">
              <p style="margin-bottom:0;">Selected or cleared (not selected)</p>
            </td>
            <td data-label="Restrict Length or Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e46 ">
              <p style="margin-bottom:0;">n/a</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Attribute Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e36 ">
              <p style="margin-bottom:0;">Date</p>
            </td>
            <td data-label="User Interface Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e41 ">
              <p style="margin-bottom:0;">Calendar</p>
            </td>
            <td data-label="Restrict Length or Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e46 ">
              <p style="margin-bottom:0;">n/a</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Attribute Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e36 ">
              <p style="margin-bottom:0;">Datetime</p>
            </td>
            <td data-label="User Interface Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e41 ">
              <p style="margin-bottom:0;">Calendar, time</p>
            </td>
            <td data-label="Restrict Length or Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e46 ">
              <p style="margin-bottom:0;">n/a</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Attribute Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e36 ">
              <p style="margin-bottom:0;">Picklist</p>
            </td>
            <td data-label="User Interface Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e41 ">
              <p style="margin-bottom:0;">Radio button or drop down</p>
            </td>
            <td data-label="Restrict Length or Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e46 ">
              <p style="margin-bottom:0;">n/a</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Attribute Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e36 ">
              <p style="margin-bottom:0;">Multipicklist</p>
            </td>
            <td data-label="User Interface Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e41 ">
              <p style="margin-bottom:0;">Checkbox or drop down</p>
            </td>
            <td data-label="Restrict Length or Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d283569e46 ">
              <p style="margin-bottom:0;">n/a</p>
            </td>
          </tr>
        </tbody>
      </table>

You can use a format mask to constrain attribute values. Do not use a format mask to restrict the length or value of attributes. For more information about the attribute format mask, see Constrain Product Attributes Using the Format Mask.

You can also set up an attribute to use a custom action.

If you change the attribute setup on a product, and that product is in use in order line items elsewhere in the system, the attributes on those line items do not change.

Attributes are stored in the JSONAttribute object. Vlocity Omnichannel APIs can use the code in this object. You can edit the JSON directly, but, if you do, do not edit the attribute using the Vlocity user interface.

To apply attributes to a product:

1. On the **Product** record detail page, in the **Product Attributes** section, from the **Add Category** picklist, select the attribute category.
    
    ![Color is selected in the list of Attribute Categories.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_attributecategorypicklist.jpg)
    
    If the attribute category has more than one attribute associated with it, the **Add Attribute** picklist is displayed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    If you have created product attribute templates, you can apply them to other products. From the **Select a template** picklist, select the product attribute template. For more information about creating product attribute templates, see Create a Product Attribute Template.
2. From the **Add Attributes** picklist, select the attribute.
    
    ![For the Logistics category, attributes are Part Number, Vendor, Supplier, and Provider.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_addattribute_product.jpg)
3. Select **Customizable** to reveal more attribute properties.
4. From the first **Attributes Setup** picklist, select the information format for the attribute.
5. From the second **Attributes Setup** picklist, select how the attribute initially appears in the user interface.
6. In the **Value** box, enter the default value for the attribute.
7. For attributes that are numbers or text, enter the minimum and maximum values for this attribute.
    
    - For attributes that require text, the **Min Length** and **Max Length** boxes control how many characters can be entered.
    - For attributes that are numbers—currency, percent, and number—the **Min** and **Max** boxes control the numeric value.
8. In the **Description** box, enter a description for the attribute. This text is displayed when a user hovers over the attribute.
9. Select **Required** to require this attribute for product configuration. Required attributes appear in the cart with asterisks (\*) next to them.
10. Select **Read Only** if the user cannot change the value of this attribute.
11. Select **Hidden** to hide this attribute in the user interface.
12. To optimize performance when a rule pertains to an attribute, select **Has Rule**.
    
    For example, you could have a rule that specifies when a processor has a certain speed, offer a specific amount of RAM.
13. To apply a format mask, see Constrain Product Attributes Using a Format Mask.
14. To apply a custom cards-based template, in the **Custom Template** box, enter the template name.
15. To use a custom action, click **More Properties** and perform the following steps
    
    - Select **Use custom action**.
    - Enter a label for the button.
    - Enter the Apex code for the custom action.
16. To add more attributes, select them from the **Add Attribute to Logistics** picklist.
17. Click **Save Product Attributes**.
18. To configure attribute rules, see Configure Attribute Rules.