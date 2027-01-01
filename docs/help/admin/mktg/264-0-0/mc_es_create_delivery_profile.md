---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bba08fc3f1cb61d74ee3c4413d539448fb902006e6f1d3c7e6fb6585804a115
title: Create a Delivery Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_create_delivery_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_delivery_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b1ccae1e6ebad95cc471ce085983a1cbee8fb2881aab7a649e4b9d3cfff6b0f
description: Follow these steps to create a delivery profile in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Delivery Profile

Follow these steps to create a delivery profile in Marketing Cloud Engagement.

1. In Marketing Cloud Engagement Setup, in the Quick Find box, enter profile, and then select **Delivery Profile**.
2. Click **Create**.
3. Complete the information in the Properties section.
    
     
    | Label | Description |
    | --- | --- |
    | **Name** | Use this value to identify the delivery profile. |
    | **External Key** | Use this value to identify the delivery profile in an API call. |
    | **Description** | Use this field to further describe the purpose of the delivery profile. |
4. Complete the information in the Delivery Information section.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:20%">
              <col style="width:80%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50546e136">Label</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50546e139">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50546e136 ">
                  <strong class="uicontrol">IP Address</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50546e139 ">
                  <p>Enter an IP address to use for sending emails.</p>
                  <p><strong class="uicontrol">Account
                      Default</strong>: Use the account default IP
                    address.</p>
                  <p style="margin-bottom:0;"><strong class="uicontrol">Private</strong>: Use your company’s dedicated
                    IP address. If you have multiple dedicated IP addresses, select one to
                    use.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50546e136 ">
                  <strong class="uicontrol">Header</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50546e139 ">
                  <p>Enter the valid value to determine the header information of the
                    send.</p>
                  <p><strong class="uicontrol">None</strong>: Don’t include a header. If you select this value,
                    include a link to the hosted version of the message within the body of the
                    email.</p>
                  <p style="margin-bottom:0;"><strong class="uicontrol">Account Default</strong>: Use the default header.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50546e136 ">
                  <strong class="uicontrol">Footer</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50546e139 ">
                  <p>Enter a valid value for the footer information of the
                    send.</p>
                  <p><strong class="uicontrol">None</strong>: Don’t include a footer. If you select this option,
                    include an unsubscribe link and your physical address within the body of the
                    email.</p>
                  <p style="margin-bottom:0;"><strong class="uicontrol">Account Default</strong>: Use the default footer.</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Save your work.