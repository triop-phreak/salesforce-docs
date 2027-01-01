---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3445bc7f68fc316ccc9577c8687b0ada768b4f71ccc9950082c13a43740f0ee7
title: Bind a Flexcard Input Value to a Data Field (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_bind_a_flexcard_input_value_to_a_data_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_bind_a_flexcard_input_value_to_a_data_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a7a0b687836038397905756ff15f05aa3f3eb7384f2f667bd3d32478a0e84fc
description: For the managed package runtime, bind the value of an Input element to a new or existing data field in your Flexcard's data source. When a user updates the input value, the data JSON updates. You can use the new data like any other piece of data from a data source. For example, update the value of an attribute sent from a parent to a child Flexcard based on user input.
products:
  - Omnistudio
release: "264"
---
# Bind a Flexcard Input Value to a Data Field (Managed Package)

For the managed package runtime, bind the value of an Input element to a new or existing data field in your Flexcard's data source. When a user updates the input value, the data JSON updates. You can use the new data like any other piece of data from a data source. For example, update the value of an attribute sent from a parent to a child Flexcard based on user input.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d240945e46">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d240945e46 ">
              <p style="margin-bottom:0;">Available beginning Winter '22.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Flexcard Designer, drag an Input element from the **Inputs** section of the Build panel.
2. To bind your input value to a data source field in one of two ways, in the Properties panel, click into **Field Binding** and perform one of the following tasks:
    
    - Bind to an existing data source field: To enable a user to update a data field in the data source, click into **Field Binding** to select a data field that exists, such as **{AccountRevenue}**. When your user updates the value of the input element, the value of AcccountRevenue in the data JSON updates.
    - Bind to a new data source field: To add new data to the data source, enter a unique name to create a data field in the data JSON. Enter as a merge field with alphanumeric characters and no spaces. For example, {SecondaryContactEmail} or {2ndryContactEmail}.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    The **Field Binding** value takes priority over the **Default Value**. When creating a data field, the default value is null. When binding to an existing data field, the default value is the value in the data source.
3. To confirm the data JSON updates when the input value changes an existing data field, perform the following tasks:
    
    1. Click the Preview tab, and enter or select a value from an input element on the canvas. For example, in a Currency Input element that binds the element to the `AccountRevenue` data field, enter a new amount, such as 5000000.
    2. In a card object in the `cards` section of the **Data JSON** panel, find the updated data field, such as `AccountRevenue: "5000000"`.
    
    ![Before: FlexCard ­Field ­Binding update field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcard_field_binding_update_field_before.png)
    
    ![After: FlexCard ­Field ­Binding update field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcard_field_binding_update_field_after.png)
4. To confirm a new data field is created in the data JSON when a user enters or selects an input value, perform the following tasks:
    
    1. Click the Preview tab.
    2. In a card object in the `cards` section of the Data JSON panel, notice there’s no data field for the one you created in the **Field Binding** property.
    3. On the canvas, enter or select a value from an input element on the canvas. For example, in an Email Input element that binds to a new `2ndryContactEmail` data field, enter an email address, such as janis@joplins.com.
    4. In the associated card object in the `cards` section of the **Data JSON** panel, find the new data field, such as `2ndryContactEmail: "janis@joplins.com"`.
    
    ![Before: FlexCard ­Field ­Binding new field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcard_field_binding_new_field_before.png)
    
    ![After: FlexCard ­Field ­Binding new field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcard_field_binding_new_field_after.png)