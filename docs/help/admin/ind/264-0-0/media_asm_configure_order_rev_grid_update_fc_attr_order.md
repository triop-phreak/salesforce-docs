---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b30f669e171d1e1ece95ae2534e159e12516fbd7df5e81a433c3808d0b65b4ce
title: Update Attribute Order in Flexcards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_configure_order_rev_grid_update_fc_attr_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_configure_order_rev_grid_update_fc_attr_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55e6fc73de898eacf87643ae5e50ae3b62b9eb97310e01edc255d207c18c194a
description: The Flexcards for the media types use mediaType and osname as information for the sfiAdsDataGrid part of the Flexcard's pagination grid, which customizes the appearance and behavior of the order grid. Make sure that the mediaType attribute is placed at the end or after the osname attribute in the list of attributes in the Flexcard properties.
products:
  - Media
release: "264"
---
# Update Attribute Order in Flexcards

The Flexcards for the media types use mediaType and osname as information for the sfiAdsDataGrid part of the Flexcard's pagination grid, which customizes the appearance and behavior of the order grid. Make sure that the mediaType attribute is placed at the end or after the osname attribute in the list of attributes in the Flexcard properties.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33170e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33170e65 ">To update attribute order in Flexcards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33170e65 ">
              <p style="margin-bottom:0;">Omnistudio Admin</p>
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
3. Deactivate the Flexcard, expand the Pagination Grid section, and click **sfiAdsDataGrid**.
4. On the properties section on the right, in the list of attributes, move the mediaType attribute is placed at the end or after the osname attribute.
5. Activate the Flexcard.