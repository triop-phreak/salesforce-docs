---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec1e716bc541cef0ac93e943d07a1b69e00e606ad7d9607c483bbe9e44503484
title: export Transformation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_export_transformation.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_export_transformation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc0b9dbb034db535726e89610f8d941cd33e1019a82381336ada0047993d0bcf
description: The export transformation creates a data file and a schema file from data in a specified source node in your dataflow. After the dataflow runs, Einstein Discovery users can access these files through the public API.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# export Transformation

The export transformation creates a data file and a schema file from data in a specified source node in your dataflow. After the dataflow runs, Einstein Discovery users can access these files through the public API.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The export transformation is available in Salesforce orgs that have Einstein Discovery enabled.

When you add an export transformation to a dataflow, you specify a source and a target parameter. The source is the node in the dataflow that outputs the data you want to export, and the target is Einstein Discovery. You also specify a user, which determines who can access the data in Einstein Discovery. If the source is a dataset configured with a security predicate, CRM Analytics applies the predicate based on the specified user. For example, if the security predicate allows the user to access only dataset records that they own, then only those dataset records are exported to Einstein Discovery.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example

Here’s an example. Let’s say your dataflow contains an sfdcDigest node, `ExtractOpportunities`, which extracts all fields from the Opportunity object. To make this data available in Einstein Discovery, add an export node to the dataflow, specifying the source node and a target of `EinsteinDiscovery`.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d152465e51">export Node in Dataflow Editor</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d152465e54">export Node in Dataflow JSON</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="export Node in Dataflow Editor" class="slds-cell-wrap" style="vertical-align:top;" headers="d152465e51 ">
                  <div><img style="width:350px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataflow_editor_export_node.png" alt="export node in dataflow builder"></div>
                </td>

                <td data-label="export Node in Dataflow JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d152465e54 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"ExportOpportunities": {
    "action": "export",
    "parameters": {
      "source": "ExtractOpportunities",
      "target": "EinsteinDiscovery",
      "userId": "005R0000000IUNDIA4"
    }
  }</code></pre>
                </td>

              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note When you add an export node in the dataflow editor, you can search for the user by name in the User field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Multivalue dimensions, for example, those used in multi-select picklists, are not included in the export file.

- **[export Parameters](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_export_transformation_operation.htm&release=264.0.0&type=5)**  
    Add an export transformation to a dataflow either in the dataflow editor, or directly in the JSON dataflow definition file. The parameters you specify are the same for both methods.