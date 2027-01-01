---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7095d213527893f9fdd4be2fb06b1c1bc288d03dad0d01d4b94ce586f13da415
title: Get Flexcard Attribute Values for Updating Decision Matrix
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_configure_order_rev_grid_obt_flexcard_attr.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_configure_order_rev_grid_obt_flexcard_attr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df46be3cb93c2f2d8723a6900ca8cb2f0f6e674bda7466870c5e410814c82b9e
description: To update the decision matrix to configure the grid, obtain the required attribute values from the Flexcard relevant to the media type.
products:
  - Media
release: "264"
---
# Get Flexcard Attribute Values for Updating Decision Matrix

To update the decision matrix to configure the grid, obtain the required attribute values from the Flexcard relevant to the media type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8432e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8432e62 ">To get the Flexcard attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8432e62 ">
              <p style="margin-bottom:0;">Omnistudio User</p>
            </td>

          </tr>
        </tbody>
      </table>

The media types use the following Flexcards:

| Media Type | Flexcard |
| --- | --- |
| Digital | sfiAdsDigitalGrid |
| Linear | sfiAdsTVGrid |
| Print | sfiAdsPrintGrid |
| Radio | sfiAdsRadioCalendarGrid, sfiAdsRadioParentGrid |

1. In the App Launcher, find and select **Omnistudio Flexcards**.
2. In the list of Flexcards, find the Flexcard for your media type, and open its active version.
3. Expand the Pagination Grid section, and click **sfiAdsDataGrid**.
4. In the properties section on the right, in the list of attributes, copy the value that corresponds to the fieldName value in the asmcolumns attribute. This value is used for the ReadOnlyFields in the decision matrix.
5. In the list of attributes, copy the **value** that corresponds to value in the **rowCustomActions** attribute. This value is used for the UnavailableActions and ReadOnlyActions in the decision matrix.