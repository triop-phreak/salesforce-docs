---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1811072353a1c5c2ef2be3db11bdfec13c9c4193d1779734e9efb8e8243c3e43
title: Clone a Data Share
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_clone_data_shares.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_clone_data_shares.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d81dd38be4932ee369d691c683e32920855c84e139d1b152cf459f5fef0c870
description: You can create a data share by cloning an existing one. You can add or remove data objects during cloning.
products:
  - Data 360
release: "264"
---
# Clone a Data Share

You can create a data share by cloning an existing one. You can add or remove data objects during cloning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d137947e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137947e63 ">To clone data shares:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137947e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, go to the Data Shares tab.
2. Click the data share that you want to clone.
3. On the data share object home page, click **Clone**.
4. For Label, enter the data share’s display name and an optional description.
    
    The API name is auto-populated to match the label, but you can change it.
5. Select the relevant data space. If you don’t have more than one data space provisioned, select **Default**.
6. Click **Next**.
7. Select or deselect data objects.
8. Click **Save**.