---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0e1829a51249e84f89f6de744d6f84fc58d8bfbb749ef4615ecef108261eccf
title: Set Up Record Types for Net Zero Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fb5bdd71449c2196dbedec4adfcee14e7636212257ebca5b268896d67cf719b
description: Set up record types and picklists to categorize your emissions sources used in emissions calculations for your environmental, vehicle assets, or building energy intensity.
products:
  - Net Zero
release: "264"
---
# Set Up Record Types for Net Zero Cloud

Set up record types and picklists to categorize your emissions sources used in emissions calculations for your environmental, vehicle assets, or building energy intensity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20341e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20341e75 ">To ciew, create, edit, and delete building energy record types: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20341e75 ">Manage Building Energy Record Types</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20341e75 ">To view, create, edit, or delete stationary asset record types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20341e75 ">Manage Stationary Asset Record Types</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20341e75 ">To view, create, edit, or delete vehicle asset record types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20341e75 ">Manage Vehicle Asset Record Types</td>

          </tr>
        </tbody>
      </table>

1. Create record types with these objects.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20341e134">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20341e137">Recommended Record Type Labels</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d20341e134 ">Stationary Asset Environmental Source</td>

                <td data-label="Recommended Record Type Labels" class="slds-cell-wrap" style="vertical-align:top;" headers="d20341e137 ">
                  <ul>
                    <li>Commercial Building</li>

                    <li>Data Center</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d20341e134 ">Vehicle Asset Emissions Source</td>

                <td data-label="Recommended Record Type Labels" class="slds-cell-wrap" style="vertical-align:top;" headers="d20341e137 ">
                  <ul>
                    <li>Fleet Vehicle</li>

                    <li>Private Jet</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d20341e134 ">Building Energy Intensity</td>

                <td data-label="Recommended Record Type Labels" class="slds-cell-wrap" style="vertical-align:top;" headers="d20341e137 ">
                  <ul>
                    <li>Building Energy Intensity: Use for records created by computing average intensities
                      by using your energy consumption data.</li>

                    <li>Regional Building Energy Intensity: Use for data obtained from external sources or
                      standards bodies, such as Commercial Buildings Energy Consumption Survey (CBECS).</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)
    
    Note To ensure that CRMA Analytics dashboards appear correctly, use the same record type label as the picklist value in the corresponding configuration object, and make the object available to the Analytics Cloud Integration User profile.
2. Map the record types.
    1. From Setup, in the Quick Find box, enter Net Zero and then select the record type configuration to map, for example, **Stationary Asset Environmental Source Record Type Configuration**.
    2. Click **New Stationary Asset Environmental Source Record Type Config**.
    3. Select a record type value, and then map the value to the corresponding type value.
    4. Save your changes
    5. Repeat these steps for **Vehicle Asset Emission Source Record Type Configuration** and **Building Energy Intensity Record Type Configuration**.

#### See Also

- [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&type=5&language=en_US)