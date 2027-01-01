---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 887feb60b99dc19b0b839bca40494b2987307656e0858ebae8bd61379fac757e
title: Add a Data Kit to a Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_publish_package_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_publish_package_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9978f4ba211be5339b11a405f4d9e1abd0e844f935c65c1d36cedcda6a3d8d2
description: After creating and publishing your data kit in Data 360 source org, add the data kit to a package and upload it using Package Manager in your Salesforce org.
products:
  - Data 360
release: "264"
---
# Add a Data Kit to a Package

After creating and publishing your data kit in Data 360 source org, add the data kit to a package and upload it using Package Manager in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d244477e67">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d244477e67 ">To add a data kit to a package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d244477e67 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

When uploading a data kit, ensure that source and target DLOs have identical names in both the publisher and target orgs.

1. In Setup, navigate to Package Manager.
2. Create a package or select an existing package.
3. In Components, click **Add**.
4. For the Component Type, select **Data Package Kit Definition**.
5. Select your standard data kit, and click **Add to Package**.
6. To generate your package installation URL, click **Upload**.
7. Name your package and click **Upload**.

After uploading the package, you can install the package in the target org. Your data kit is now available to install data streams and other components in Data 360.

#### See Also

- [_Salesforce Help_: Deploy Data Kit Components in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_deploy_data_kit_components.htm&release=264.0.0&type=5 "After you create and install a standard data kit in a managed package, you can deploy package components such as data streams, batch data transforms, calculated insights, and data graphs from Data 360 with Package Manager in your target org.")