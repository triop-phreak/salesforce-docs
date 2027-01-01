---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fee030c356c4d64c5a082b52178b2251ec2f657767008c868ac8f86ca8c6ec6d
title: Data Processing Engine Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d71986fab126fb1a00348407f196c487080dd114276b481f1932c6aa5b01ae6
description: The Data Processing Engine builder is a visual interface where you can create, manage, and run Data Processing Engine definitions.
products:
  - Cross Cloud
release: "264"
---
# Data Processing Engine Builder

The Data Processing Engine builder is a visual interface where you can create, manage, and run Data Processing Engine definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

Use the builder to define and manage the various nodes and input variables that you want to use in your data transformation process.

![Data Processing Engine builder visual interface](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/data_processing_engine_builder.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16797e70">Number</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16797e73">Use</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d16797e70 ">1</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d16797e73 ">
              <p>Use the quick actions to:</p>
              <ul>
                <li>Select a node and recenter the node canvas on the selected node</li>

                <li>Update the name, description, and process type of the definition</li>

                <li>Upload and download the definition as a JSON file</li>

                <li>Add a node to the canvas</li>

                <li>Open the Nodes and Variables panel</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d16797e70 ">2</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d16797e73 ">
              <p>Use the Nodes and Variables panel to:</p>
              <ul>
                <li>Review the nodes and input variables that are available in the definition</li>

                <li>Select a node on the canvas</li>

                <li>Add and edit input variables</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d16797e70 ">3</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d16797e73 ">
              <p>Use the canvas to:</p>
              <ul>
                <li>Configure nodes</li>

                <li>Review the sequence of nodes in the definition</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d16797e70 ">4</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d16797e73 ">
              <p>Use the quick actions to:</p>
              <ul>
                <li>Open the data preview mode and generate a data preview of the definition</li>

                <li>Save the definition</li>

                <li>Clone the definition</li>

                <li>Activate the definition<p>You can run active definitions but you can't edit
                    active definitions. To edit an active definition, deactivate it. You can't
                    deactivate a definition while one of its runs is in progress.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Data Processing Engine Nodes](https://help.salesforce.com/s/articleView?id=ind.dpe_nodes.htm&release=264.0.0&type=5 "In Data Processing Engine, nodes are the basic building blocks that let you construct complex data processing flows. Nodes represent specific operations or transformations that can be performed on data. Each type of node lets you transform your data in a different way.")
- [Use Input Variables to Define Dynamic Processing Rules](https://help.salesforce.com/s/articleView?id=ind.dpe_define_input_variables.htm&release=264.0.0&type=5 "Define flexible data processing rules by using input variables to define default values, filter records, and create formulas. To dynamically control the data filters and formulas at run time, create variables without values and use them to configure Filter and Formula nodes. During a definition run, specify variable values based on your specific requirements. For example, to filter opportunities above a certain value for different fiscal years, set a default value for the input variable and then update it when you run the definition.")
- [Share Data Processing Engine Definitions](https://help.salesforce.com/s/articleView?id=ind.dpe_package.htm&release=264.0.0&type=5 "You can create Data Processing Engine definitions and share them with other Salesforce orgs using managed and unmanaged packages and change sets. Partners and independent software vendors (ISV) can create and share definitions with their customers.")