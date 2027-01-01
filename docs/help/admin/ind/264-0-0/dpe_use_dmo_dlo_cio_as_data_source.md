---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ac713b4dd1c9414e3d51ba4f386320d3f7034fbe6985902bb2664a5e897ff5d
title: Use Salesforce Object and Data 360 Objects as Data Sources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_use_dmo_dlo_cio_as_data_source.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_use_dmo_dlo_cio_as_data_source.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83f2061537283abdc38836198a7a230737ad106d1a300c55c43ba3f6804a943e
description: In the Data 360 runtime, you can use Salesforce objects and Data 360 objects such as data lake objects (DLOs), data model objects (DMOs), or calculated insights objects (CIOs) as data sources.
products:
  - Cross Cloud
release: "264"
---
# Use Salesforce Object and Data 360 Objects as Data Sources

In the Data 360 runtime, you can use Salesforce objects and Data 360 objects such as data lake objects (DLOs), data model objects (DMOs), or calculated insights objects (CIOs) as data sources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12409e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12409e73 ">To configure a datasource node:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12409e73 "><span>
                <a href="https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm&amp;release=264.0.0&amp;type=5" title="Assign users system permissions, object access, and permission sets that they require to manage, run, and monitor Data Processing Engine (DPE) definitions. User permissions for Data Processing Engine vary based on the runtime platform your company uses to run definitions.">View permissions information.</a>
              </span></td>

          </tr>
        </tbody>
      </table>

On home orgs, you can use select a data source that resides on the home org or on connected companion orgs. Whereas in companion orgs, you select data sources that reside in the companion org.

1. In the Configuration section, select the type of object to use as data source.
    
    The data source options that are available depend on the definition's runtime execution object type:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12409e125">Runtime Execution Object Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12409e128">Supported Data Source Object Types</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Runtime Execution Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d12409e125 ">Data Lake Objects</td>

                <td data-label="Supported Data Source Object Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d12409e128 ">
                  <ul>
                    <li>Data lake objects (DLOs)</li>

                    <li>Salesforce objects</li>

                    <li>CSV files<p>To learn more, see <a href="https://help.salesforce.com/s/articleView?id=ind.dpe_create_data_source_node_csv_file.htm&amp;language=en_US" target="_blank">Use CSV Files as Data
                          Sources</a>.</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Runtime Execution Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d12409e125 ">Data Model Objects</td>

                <td data-label="Supported Data Source Object Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d12409e128 ">
                  <ul>
                    <li>Data model objects (DLOs)</li>

                    <li>Salesforce objects</li>

                    <li>CSV files<p>To learn more, see <a href="https://help.salesforce.com/s/articleView?id=ind.dpe_create_data_source_node_csv_file.htm&amp;language=en_US" target="_blank">Use CSV Files as Data
                          Sources</a>.</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Runtime Execution Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d12409e125 ">Calculated Insights</td>

                <td data-label="Supported Data Source Object Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d12409e128 ">Calculated insight objects (CIOs)</td>

              </tr>
            </tbody>
          </table>
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_important.png)
    
    Important The Salesforce CRM Connector that sends data from the Platform to Data 360 doesn't support a set of standard objects and these unsupported objects can't be used as data source. See the list of unsupported objects in [Object Support for CRM Data Streams](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_unsupported_objects_types.htm&language=en_US).
2. In the Source Object field, select an object, and then click **Select Fields** to add fields to be used from the source object.
    
    The aliases of the selected fields are automatically filled. The field is then referred to by its alias in the nodes that reference the field.
3. If you selected Salesforce object as the data source, click **Add Related Object** to select a related object and then click **Select Fields** to add its fields as data sources.
    
    The objects listed as related objects have a lookup relationship with the data source object. For related object fields, always specify an alias.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_tip.png)
    
    Tip An alternative to adding related objects from a data source in a single Data Source node is to create separate Data Source nodes for each related object. After you've created nodes for all the objects, use Join nodes to join their records using lookup ID fields.
    
    If you added one or more fields to the Salesforce object, then make sure to [enable object and field permissions](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org.htm&type=5&language=en_US) for Salesforce CRM in Data 360.
4. Save your node configuration.

#### See Also

- [Add a Source Field](https://help.salesforce.com/s/articleView?id=data.c360_a_add_new_source_fields.htm&language=en_US)