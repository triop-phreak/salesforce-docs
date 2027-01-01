---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f30fb2b35f2871778fb6a4071570675ee11455ab39b12cee54fe629dd84fba22
title: Enable Provider Search for Crisis Support Center Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_crisis_center_enable_provider_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_enable_provider_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c86a6b590a1f8cd886dcc42560daa42f2f26df627f7ffb6050596e83d404645
description: Enable Provider Search so that crisis center counselors can search for relevant providers for clients, directly in the Crisis Support Center Management app. Then, ensure that data about practitioners, facilities, and their relationships is set up correctly.
products:
  - Health
release: "264"
---
# Enable Provider Search for Crisis Support Center Management

Enable Provider Search so that crisis center counselors can search for relevant providers for clients, directly in the Crisis Support Center Management app. Then, ensure that data about practitioners, facilities, and their relationships is set up correctly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32732e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32732e66 ">To use the Crisis Support Center Management app </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32732e66 ">Manage Crisis Support Center Management App</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Provider Search, and then select Provider Search Settings.
2. Enable **Provider Search**.
3. Follow the guided setup steps to set up Provider Search. For more details, see [Set Up Data for Provider Search](https://help.salesforce.com/s/articleView?id=ind.admin_create_provider_search_data.htm&release=264.0.0&type=5 "Create records for practitioners and facilities that contain the basic information your users need in provider search results.").

#### See Also

- [_Salesforce Help_: Configure Provider Search to Help People Find Providers](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_setup.htm&type=5&language=en_US)