---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8b2553598c1e0cd5ae389aa62fc73b939fbd81d6b03a4c7808ac0ad84f05f70
title: Install Standard Data Bundles Powered by Data Kits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_install_standard_data_bundles_powered_by_data_kits.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_install_standard_data_bundles_powered_by_data_kits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20e2ec5692a2ed7708e52ca27aa606bb4274651bc270544a5240ba11f92f8f56
description: After you create your Data 360 instance and set up your Salesforce CRM connection, you can install standard data bundles that are powered by data kits to deploy data within Data 360.
products:
  - Data 360
release: "264"
---
# Install Standard Data Bundles Powered by Data Kits

After you create your Data 360 instance and set up your Salesforce CRM connection, you can install standard data bundles that are powered by data kits to deploy data within Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d173387e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173387e69 ">To access Data Cloud Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173387e69 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note In Standard Data Bundles, the data kits that back the standard data bundles are available based on your current licensing and products you use within Salesforce. The data kits that power the Service Cloud and Sales Cloud are available if you’ve set up your Salesforce CRM.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note The Installed Version is the version currently installed. The Latest Version is the most current version of the standard data bundle.

1. Go to **Data Cloud Setup**.
2. Under Salesforce Integrations, select **Salesforce CRM**.
3. In the list of Standard Data Bundles, click ![List menu down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_audience_list_menu_arrow.png) for the desired bundle, and select **Install**.
4. In the Package Install flow, follow the standard process for installing a data kit.
    
    To uninstall a standard data bundle, click ![List menu down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_audience_list_menu_arrow.png) for the desired bundle, and select **Uninstall**. Then, follow the standard uninstall process for a data kit.

#### See Also

- [_Salesforce Help_: Data Kits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_package_kits.htm&release=264.0.0&type=5 "Use a data kit in Data 360 to streamline package creation and installation. You can manage all packageable Data 360 features in the data kit. You can create data stream bundles and also include data model customization and relationships.")