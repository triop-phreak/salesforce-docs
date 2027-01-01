---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 949d99255a4d8dd645c68dbc956089b42dc8cfbd02dfc518120cb7b97e45dae5
title: Set Up Energy Use Data Collection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_set_up_energy_use_data_collection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_set_up_energy_use_data_collection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecc91a49966ab694b17bd0548440d356f68399a572d5e8665bdd66be57153e5e
description: Configure the Collect Energy Use Data flow template to collect energy use data across distributed stakeholders. Customize the template according to your business needs and add the flow to Lightning pages.
products:
  - Net Zero
release: "264"
---
# Set Up Energy Use Data Collection

Configure the Collect Energy Use Data flow template to collect energy use data across distributed stakeholders. Customize the template according to your business needs and add the flow to Lightning pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19178e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19178e72 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19178e72 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19178e72 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19178e72 ">Run Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19178e72 ">To copy and customize a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19178e72 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)

Note Upload individual energy use records by using the Collect Energy Use Data flow component. Upload bulk energy use records by using [CSV Data Management for Industries](https://help.salesforce.com/s/articleView?id=ind.csv_file_import.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Use a Template**.
4. In the list of templates, select **Collect Energy Use Data**, and click **Create**.
5. To customize the flow according to your business requirements, select an element and click **Edit Element**.
    
    Some customization possibilities include adding or removing energy use types, fields for each energy use type, and instructional text. See [Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&type=5&language=en_US).
6. Save your changes.
7. Enter the information for Flow Label, Flow API Name, and Description, and save your changes.
8. Activate the flow.
    
    See [Activate or Deactivate a Flow Version](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_activate.htm&type=5&language=en_US).
9. Add the Collect Energy Use Data flow component or your cloned version to a Lightning page.
    
    See [Add a Flow to a Lightning Page](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_lab.htm&type=5&language=en_US).
10. Activate the Lightning page.
    
    See [Activate Lightning Experience Record or Home Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&language=en_US).
11. Grant object permissions to users to create energy use records.
    
    The permission sets Net Zero Cloud Light and
    
    Net Zero Cloud
    
    Manager simplify granting object permissions. You can assign these sets to users or use them as a reference guide for granting object permissions. See [Troubleshoot Object and Record Access Issues](https://help.salesforce.com/articleView?id=admin_insufficient_privileges_map.htm&language=en_US).

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&type=5&language=en_US)
- [Distribute a Flow to Users in Your Org](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal.htm&type=5&language=en_US)
- [Limit User Access to Execute Flows](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_security.htm&type=5&language=en_US)