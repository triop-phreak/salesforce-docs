---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 276931226b879124aee37e0d864a581b3dcc09b6288eb66cc64912b573d6cc39
title: Create Triggers in Google Tag Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_triggers_in_google_tag_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_triggers_in_google_tag_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 092f5000076795bf2939e0c2ce4be046bd3b974ee570071d30ac24f6489cae2f
description: For the managed package runtime, triggers define when tags are invoked.
products:
  - Omnistudio
release: "264"
---
# Create Triggers in Google Tag Manager (Managed Package)

For the managed package runtime, triggers define when tags are invoked.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For additional information, see [Custom event trigger](https://support.google.com/tagmanager/answer/7679219?hl=en&amp;ref_topic=7679108#custom_event_trigger).

1. From the Google Tag Manager account page, click **Triggers** | **New**.
2. Edit the trigger name at the top of the page to read gtm.load Trigger.
3. Click **Trigger Configuration** and choose **Custom Event** as the type.
4. For the **Event name**, type gtm.dom.
5. Click **Save**.
6. Repeat these steps to create triggers of type **Custom Event** with the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d258299e122">
                  <p style="margin-bottom:0;">Trigger Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d258299e128">
                  <p style="margin-bottom:0;">Event Name</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d258299e122 ">
                  <p style="margin-bottom:0;">Product Click Trigger</p>
                </td>

                <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d258299e128 ">
                  <p style="margin-bottom:0;">productClick</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d258299e122 ">
                  <p style="margin-bottom:0;">Add to Cart Trigger</p>
                </td>

                <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d258299e128 ">
                  <p style="margin-bottom:0;">addToCart</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d258299e122 ">
                  <p style="margin-bottom:0;">Remove from Cart Trigger</p>
                </td>

                <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d258299e128 ">
                  <p style="margin-bottom:0;">removeFromCart</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d258299e122 ">
                  <p style="margin-bottom:0;">Checkout Trigger</p>
                </td>

                <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d258299e128 ">
                  <p style="margin-bottom:0;">checkout</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d258299e122 ">
                  <p style="margin-bottom:0;">Checkout Option Trigger</p>
                </td>

                <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d258299e128 ">
                  <p style="margin-bottom:0;">checkoutOption</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d258299e122 ">
                  <p style="margin-bottom:0;">Purchase Trigger</p>
                </td>

                <td data-label="Event Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d258299e128 ">
                  <p style="margin-bottom:0;">purchase</p>
                </td>

              </tr>
            </tbody>
          </table>

What’s next: [Create the Page View Tag in Google Tag Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_page_view_tag_in_google_tag_manager.htm&release=264.0.0&type=5 "For the managed package runtime, the Page View Tag is invoked every time a tracked page is loaded.").