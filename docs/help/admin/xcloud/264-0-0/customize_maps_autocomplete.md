---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82f44eeb17d9c3b54627ef7c453fa518d910f38729d0aef547f5023cdfaa4886
title: Autocomplete Addresses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/customize_maps_autocomplete.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.customize_maps_autocomplete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f44d27b2ae5301a84e09dc5694dd4444e52a519e18bd234e2ba19f015b4668b
description: When you enable autocomplete addresses, users of Salesforce app, Experience Cloud Aura, and Experience Cloud Lightning Web Runtime (LWR) sites can enter text in address fields and see possible matching addresses in a picklist.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Autocomplete Addresses

When you enable autocomplete addresses, users of Salesforce app, Experience Cloud Aura, and Experience Cloud Lightning Web Runtime (LWR) sites can enter text in address fields and see possible matching addresses in a picklist.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117619e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117619e73 ">To modify maps and location settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117619e73 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note When a user selects an address from an autocomplete picklist result, the address is stored in the language assigned to that user.

1. From Setup, in the Quick Find box, enter Maps, select **Maps and Location Settings**, and then click **Edit**.
2. Select **Enable Maps and Location Services (powered by Google)**, and then select **Autocomplete standard address fields**.
3. Save your changes.

#### See Also

- [Considerations for Autocompleting Addresses](https://help.salesforce.com/s/articleView?id=xcloud.customize_maps_considerations.htm&release=264.0.0&type=5 "Get familiar with these considerations before you enable the autocomplete address fields feature.")