---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd733fd9451971dc896e381f8869937b226619d4bcb122b736d3cfac2e7a6770
title: Update a Data Kit in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_update_a_data_kit_in_customer_data_platform.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_update_a_data_kit_in_customer_data_platform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fea1b10c752cf2cb1552e65c6953d7a97b6dbd264c8a2dbb35e7479e6e94304e
description: You can update an existing data kit when you modify Salesforce CRM and B2C Commerce data streams, data models, mappings, and relationships. You can also retrieve and deploy the updated data kit from Data 360 with Package Manager in your Salesforce org.
products:
  - Data 360
release: "264"
---
# Update a Data Kit in Data 360

You can update an existing data kit when you modify Salesforce CRM and B2C Commerce data streams, data models, mappings, and relationships. You can also retrieve and deploy the updated data kit from Data 360 with Package Manager in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d257528e68">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d257528e68 ">To update a data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d257528e68 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In your Data Cloud publisher org, click **Setup**, and select **Data Cloud Setup**.
2. Make necessary changes to your Data 360 features that are packaged in a data kit.
    
    For example, you can add new mappings or modify fields for data streams.
3. Under Developer Tools, click **Data Kits**.
4. Select your data kit, verify the changes made, and click **Update**.
5. Create and publish the updated package.
    1. In your publisher org, create a new package version.
    2. To publish the updated package, click **Publish**.

Your data kit is updated. Install the package in your subscriber org and deploy the components from the updated package.

#### See Also

- [_Salesforce Help_: Publish a Data Kit](https://help.salesforce.com/s/articleView?id=data.c360_a_publish_package_kit.htm&release=264.0.0&type=5 "After creating and publishing your data kit in Data 360 source org, add the data kit to a package and upload it using Package Manager in your Salesforce org.")