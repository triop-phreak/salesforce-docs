---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53def36659f57cc521980218ceaea327c76348024267c57e35909b3de698b25a
title: Uninstall a Deployed Data Kit in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_uninstall_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_uninstall_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8083ed2d41aa8803f303bf5b9420fd0558eb8ce967968ad2142d8357baa3fe1c
description: Removing unused or outdated data kits keeps your org organized and efficient. To uninstall a data kit deployed from a managed package, first undeploy the deployed data kit components and their dependencies from all data spaces. Then, uninstall the managed package.
products:
  - Data 360
release: "264"
---
# Uninstall a Deployed Data Kit in Data 360

Removing unused or outdated data kits keeps your org organized and efficient. To uninstall a data kit deployed from a managed package, first undeploy the deployed data kit components and their dependencies from all data spaces. Then, uninstall the managed package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d43516e71">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43516e71 ">To uninstall a data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43516e71 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In your target org, go to Data 360 Setup.
2. Under Developer Tools, click **Data Kits**.
3. Open your data kit, and click **Un-deploy**.
    
    Managed package data kits lock deployed components by design. To remove these components, undeploy the data kit.
4. Select the data space to remove the deployed components, and click **Un-deploy**.
    
    Repeat these steps to remove the deployed components from all the data spaces.
5. After you remove all the components, uninstall the managed package with the data kit. See [Uninstall a Managed Package.](https://help.salesforce.com/s/articleView?id=xcloud.distribution_uninstalling_packages.htm&type=5&language=en_US)