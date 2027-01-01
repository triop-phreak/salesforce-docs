---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aefc1148e079816bc5f665c7dcc621c131089ad537882978a445022cda66f6e4
title: Install and Manage the C360 Semantic Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_c360sdm_setup_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_c360sdm_setup_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d05d3a4dea0ecfb5dc1af1d7ba6df6f06eb6ca340f585defe787dcc0bbdd8a7e
description: The C360 Semantic Model is automatically added to your default data space when you have Tableau Next. This procedure is for adding the C360 Semantic Model to additional data spaces.
products:
  - Data 360
release: "264"
---
# Install and Manage the C360 Semantic Model

The C360 Semantic Model is automatically added to your default data space when you have Tableau Next. This procedure is for adding the C360 Semantic Model to additional data spaces.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12102e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12102e63 ">To install a semantic model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12102e63 ">Data Cloud Architect</td>

          </tr>
        </tbody>
      </table>

1. From Setup menu, go to **Apps** \> **Intelligent Apps** \> **C360 Semantic Model.**
2. On the C360 Semantic Model Setup page, open the dropdown menu for the data space where you want to add the C360 Semantic Model, and click **Install**.
    
    Note that the dropdown menu can include these options.
    
    - Install: Add the first instance of a version.
    - Manage & Monitor: View monitoring and resources information.
    - Reconfigure: Re-install the same version again.
    - Upgrade: Install the latest version.
3. (Optional) If you have multiple data spaces configured, you can add a distinct version of the C360 Semantic Model for each. Repeat Step 2 for each data space where you want to install the C360 Semantic Model.
4. Allow some time for the components to install. You can view progress under the tab for the data space. The Setup page adds a tab for each installed C360 Semantic Model, where you can view monitoring and resources information. When installed in a data space that is not the default, the name of the tab includes the data space name as a prefix, for example, “AMER - C360 Semantic Model.”
5. (Optional) To extend a C360 Semantic Model, go to **Data Cloud** > **Semantic Layer**.

#### See Also

- [_Salesforce Help_: About Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&language=en_US)