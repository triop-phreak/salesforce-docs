---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0dc7cd2e6f198161ddacf2be1ec8a6b965a56ed8d7d809c3b5935f497b71fcfa
title: View Activations in Data Explorer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_get_activated_profiles_in_data_explorer.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_get_activated_profiles_in_data_explorer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8773c2dc67049506c08e0462282200003e775530592f310ba82a8094380c0a21
description: View your activation data for a specific activation target in Data 360. You can view results up to the past 30 days.
products:
  - Data 360
release: "264"
---
# View Activations in Data Explorer

View your activation data for a specific activation target in Data 360. You can view results up to the past 30 days.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d55564e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55564e72 ">To view Data Explorer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55564e72 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, click **Data Explorer**.
2. Select a data space.
3. From the Object dropdown list, select **Data Model Object**.
4. Select the DMO (for example, Activation Audience - Activation Target Name), and view the results.
    
    ![View activated objects in Data Explorer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_data_explorer.png)

- **[Find Segments in Data Model Objects (DMOs)](https://help.salesforce.com/s/articleView?id=data.c360_a_segments_in_audiences.htm&release=264.0.0&type=5)**  
    After you create and activate segments to Data 360, you can find segments via the Query API or in Data 360.

#### See Also

- [_Salesforce Help_: View Your Data in Data Explorer](https://help.salesforce.com/s/articleView?id=data.c360_a_view_your_data.htm&release=264.0.0&type=5 "In Data Explorer, you can view Data 360 data from your data lake objects (DLOs), data model objects (DMOs), calculated insight objects (CIOs), or data graphs. You can personalize your view by editing the columns and use filters to show only the most relevant data for the selected object.")