---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 971a01fb2410e5256b78873620a41c014e801ec7112665265cec66bd33598a43
title: Show Preferred and Alternate Fields in a Provider Card by Using Visibility Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_management_provider_card_preferred_fields_alternate_fields_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_provider_card_preferred_fields_alternate_fields_visibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d31724215e86d67a2dc0d66ea6fe5d962df5c6a4de39d006a1c91a5f0a35be8
description: Configure a provider card to dynamically show data from alternative sources when a preferred field isn’t populated. For example, make the Healthcare Provider object’s Provider Type field your preference, but if the field isn’t populated, the card dynamically shows your selected alternate field source, such as the Specialty Role field in the Healthcare Provider Specialty.
products:
  - Life Sciences
release: "264"
---
# Show Preferred and Alternate Fields in a Provider Card by Using Visibility Conditions

Configure a provider card to dynamically show data from alternative sources when a preferred field isn’t populated. For example, make the Healthcare Provider object’s Provider Type field your preference, but if the field isn’t populated, the card dynamically shows your selected alternate field source, such as the Specialty Role field in the Healthcare Provider Specialty.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d198840e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d198840e66 ">To add visibility conditions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d198840e66 ">Life Science Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

By default, the provider card displays a provider’s preferred address based on the Provider Account Territory Info record. However, if the record’s Preferred Address field isn’t populated, the card shows the preferred address in the Contact Point Address field.

1. From Setup, in the Quick Find box, find and select **Actionable Relationship Center**.
2. Edit the provider card template, and click **Switch to Card**
3. Create a section, and enter a section name.
4. Add the preferred field.
    1. In Element Type, select **Pill Group**, and add a field item.
    2. Select the source object and source field.
        
        For example, select Healthcare Provider as the object, and select Provider Type as the field.
    3. On the element’s Visibility Conditions tab, select the object and field, and set the operation to **Is Not Null**.
5. Add the alternate field.
    1. In Element Type, select **Pill Group**, and add a field item.
    2. Select a source object and field that represents your alternate data source.
        
        For example, select Healthcare Provider Specialty as the object and select Specialty Role as the field.
    3. On the element’s Visibility Conditions tab, select the object and field, and set the operation to **Is Null**.
6. Save your changes.