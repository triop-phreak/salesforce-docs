---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4aeb01334b411781b10e3e979a4d56f4c66acad00449b6057f2b7a3ed7d9db7
title: Deploy Data Kit Components in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_deploy_data_kit_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_deploy_data_kit_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 780805efd89ee496a328e52992d28a9c5155a742df8791ab28ff5ad1b2ef00d7
description: After you create and install a standard data kit in a managed package, you can deploy package components such as data streams, batch data transforms, calculated insights, and data graphs from Data 360 with Package Manager in your target org.
products:
  - Data 360
release: "264"
---
# Deploy Data Kit Components in Data 360

After you create and install a standard data kit in a managed package, you can deploy package components such as data streams, batch data transforms, calculated insights, and data graphs from Data 360 with Package Manager in your target org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d216514e74">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216514e74 ">To deploy data kit components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216514e74 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, understand the deployment guidelines and limitations.

- Before you deploy a data kit, verify that every corresponding project, database, dataset, schema, and table has the same name in the source and target environments. A data kit captures these names from the source connection and doesn’t remap them during deployment. If any name differs, deployment fails. For example, deployment fails if a schema is named `Sales` in the source environment but `DevSales` in the target environment.

1. In your org, create and install a managed package with a data kit.
    
    See [Create and Install Your Package](https://help.salesforce.com/s/articleView?id=data.c360_a_create_install_package.htm&release=264.0.0&type=5 "Use a managed package to build a Data 360 app and distribute it on AgentExchange. Packaging is the container that you fill with metadata, and it holds the set of related features, customizations, and schema that make up your app. A package can include many different metadata components, and you can package a single component, an app, or library.").
2. Go to your target org, and use the package URL to install the managed package.
3. In your target org, under Developer Tools, click **Data Kits**.
4. Open your data kit, and click **Data Kit Deploy**.
5. To deploy the data kit components, select a data space, and add the connection org details of the data bundle.
6. Click **Deploy**.
    
    The deployments follow the order defined in the publisher org.
    
    When you package and deploy DMOs in a data kit, their relationships and tags are automatically included if they are defined during the packaging process.
7. To check the deployment status, click **Deployment History**.
    
    If a component fails during deployment, the process stops, and any subsequent components in the sequence aren’t deployed.

To programmatically deploy all the data kit components in the target org, use the [Deploy Data Kit Components](https://developer.salesforce.com/docs/data/connectapi/references/spec#tag/Data-Kits/paths/~1ssot~1data-kits~1%7BdataKitDevName%7D/patch) Connect REST API endpoint.

After you deploy the packaged data stream, your data stream is created and is identical to the one in your package instance. If the data stream in your package was mapped to data models, they’re mapped automatically.

#### See Also

- [_Salesforce Developers_: Data 360 Developer Guide](https://developer.salesforce.com/docs/data/data-cloud-dev/guide/get-started.html)