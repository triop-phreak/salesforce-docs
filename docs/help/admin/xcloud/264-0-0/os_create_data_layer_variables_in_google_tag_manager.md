---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a748877331be5d60cc710968f93d5aa5efa3a42e65735972267fb7133b072808
title: Create Data Layer Variables in Google Tag Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_data_layer_variables_in_google_tag_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_data_layer_variables_in_google_tag_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18f1e74d38108ba04d1f41759d07da130b66019e00fbb5daa458e8d60bbd920d
description: For the managed package runtime, creating data layer variables lets you create fewer and more versatile event tags.
products:
  - Omnistudio
release: "264"
---
# Create Data Layer Variables in Google Tag Manager (Managed Package)

For the managed package runtime, creating data layer variables lets you create fewer and more versatile event tags.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For additional information, see [The data layer](https://developers.google.com/tag-platform/devguides/datalayer).

1. From the Google Tag Manager account page, click **Variables**.
2. Under **User-Defined Variables**, click **New**.
3. Change the variable name at the top of the page from **Untitled Variable** to Event Category Variable.
4. Click **Variable Configuration** and choose **Data Layer Variable** as the type.
5. In the **Data Layer Variable Name** field, type category.
6. Click **Save**.
7. Repeat these steps to create more variables of type **Data Layer Variable** with the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d293791e134">
                  <p style="margin-bottom:0;">Variable Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d293791e140">
                  <p style="margin-bottom:0;">Data Layer Variable Name</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Variable Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d293791e134 ">
                  <p style="margin-bottom:0;">Event Action Variable</p>
                </td>

                <td data-label="Data Layer Variable Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d293791e140 ">
                  <p style="margin-bottom:0;">action</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Variable Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d293791e134 ">
                  <p style="margin-bottom:0;">Event Label Variable</p>
                </td>

                <td data-label="Data Layer Variable Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d293791e140 ">
                  <p style="margin-bottom:0;">label</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Variable Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d293791e134 ">
                  <p style="margin-bottom:0;">Event Value Variable</p>
                </td>

                <td data-label="Data Layer Variable Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d293791e140 ">
                  <p style="margin-bottom:0;">value</p>
                </td>

              </tr>
            </tbody>
          </table>

What’s next: [Create Triggers in Google Tag Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_triggers_in_google_tag_manager.htm&release=264.0.0&type=5 "For the managed package runtime, triggers define when tags are invoked.").