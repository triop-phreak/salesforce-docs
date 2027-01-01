---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f57eefbe050003e675fcf5875b843d4e46ad8ce4e83ae60267c518517cde6067
title: View a Flexcard's Data JSON (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_view_a_flexcard_s_data_json.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_view_a_flexcard_s_data_json.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93fad36adae460022ccaa5920f0b056396f1645a0a75816d54346a6f6b53e6c7
description: For the managed package runtime, view your Flexcard's data JSON from the Preview tab of the Flexcard Designer. Look for potential issues in how your data source populates elements before publishing your Flexcard or sending data to another component. The Data JSON panel updates when you interact with the Flexcard, such as when entering data in an input field or clicking an action.
products:
  - Omnistudio
release: "264"
---
# View a Flexcard's Data JSON (Managed Package)

For the managed package runtime, view your Flexcard's data JSON from the Preview tab of the Flexcard Designer. Look for potential issues in how your data source populates elements before publishing your Flexcard or sending data to another component. The Data JSON panel updates when you interact with the Flexcard, such as when entering data in an input field or clicking an action.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

If your Flexcard has a child Flexcard, only its name appears in the Data JSON panel.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182217e52">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d182217e52 ">
              <p style="margin-bottom:0;">Available beginning Summer '21.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Flexcard Designer, click Preview.
2. In the **Data JSON** tab, view data applicable your Flexcard visible in the Preview. Click the arrow next to any object node to see its child nodes.
3. To confirm the records return as expected, click the **records** object in the **dataSource** object.
4. To confirm that the Data JSON updates when you interact with the Flexcard:
    
    1. On the canvas, click an action that updates the data.
    2. In **Data JSON**, click a rendered card object in the **cards** object to see the updated data.
    3. If an action updates the data source, click an object in the **dataSource** | **config** or **records** object to view updates.
5. To view the state of the rendered card, see StateName under each **cards** object.
6. To view session variables created in the Setup Panel, click the **Session** object. See [Add Session Variables to a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_session_variables_to_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, set attributes available from a component, or store values from data sources or external systems to access globally on a Flexcard. For example, set an API key or track pagination. Use the merge field {Session.var} to parse the value.").