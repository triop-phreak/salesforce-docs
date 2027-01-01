---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00d5f1241ccd75437cca845609fe060d8f621c05717fb758d0b4319276f5a53b
title: Create and Publish a Standard Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_stream_bundle_package_kits.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_bundle_package_kits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a8ad9c67cee0875b6a53b7b8864e8c374e7fe8ad0b421d7506fc07c73a38b56
description: Streamline package creation and the installation experience for Data 360 objects by wrapping together the metadata and relationships into a standard data kit. Use a Developer Edition org that supports managed packages to create and publish a standard data kit. Use a DevOps data kit to migrate metadata across orgs.
products:
  - Data 360
release: "264"
---
# Create and Publish a Standard Data Kit

Streamline package creation and the installation experience for Data 360 objects by wrapping together the metadata and relationships into a standard data kit. Use a Developer Edition org that supports managed packages to create and publish a standard data kit. Use a DevOps data kit to migrate metadata across orgs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d70062e69">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70062e69 ">To create a data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70062e69 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Step 1: Create a Standard Data Kit

Use this process to create a standard data kit for a first-generation managed package. For packaging Data 360 in a second-generation managed package using a data kit, see [Workflow for Data 360 Second-Generation Managed Packages](https://developer.salesforce.com/docs/data/data-cloud-dev/guide/data-cloud-2gp-workflow.html).

1. In your Developer Edition org, go to **Data Cloud Setup**.
2. Under Developer Tools, click **Data Kits**.
3. Click **New**.
4. Name the data kit and add an optional description, such as what it contains.
5. Save your changes.

## Step 2: Add Data 360 Features to a Data Kit

1. Add one or more of the Data 360 features by clicking **Add** in the appropriate section, then configure the data kit details.
    
    ![Diagram showing how to add Data 360 configurations to a data kit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/data_kit_add_components.png)
    
    To find out which Data 360 features are packageable, see [Data 360 Extensibility Readiness Matrix](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_isv_readiness_data.htm).
2. Save your changes.

## Step 3: Publish a Data Kit

1. To review the auto-publishing sequence of the components, click **Publishing Sequence**.
    
    The system publishes components based on their creation dates. When there are dependencies between components, clearly define the sequence order. For instance, if segments rely on calculated insights, place the calculated insights before the segments. This ensures all necessary data is available and up-to-date when the segments are published.
2. Click **Publish**.

Your data kit is published. You can now upload the data kit in Package Manager and deploy the data kit components in your Salesforce org.

#### See Also

- [_Salesforce Help_: Add a Data Kit to a Package](https://help.salesforce.com/s/articleView?id=data.c360_a_publish_package_kit.htm&release=264.0.0&type=5 "After creating and publishing your data kit in Data 360 source org, add the data kit to a package and upload it using Package Manager in your Salesforce org.")
- [_Salesforce Developers_: Data 360 Extensibility Readiness Matrix](https://developer.salesforce.com/docs/data/data-cloud-ref/guide/c360a-api-isv-readiness-data.html)
- [_Salesforce Developers_: Data 360 Developer Guide](https://developer.salesforce.com/docs/data/data-cloud-dev/guide/data-cloud-2gp-workflow.html)