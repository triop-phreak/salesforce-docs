---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04f7b0067c81abff67430eeb63894e4c7e6e053cf1cb2c27a3fed0cd611ad101
title: Set Up Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_setup_wave_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_setup_wave_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97a5e3137b92cf891a1aa74d4df648a14f889bc0fdc85d791352ef1a8f01199d
description: Upload extended metadata (XMD) files to make sure that all custom colors, labels, and quick actions are available for dashboards in Analytics for Health Cloud. Extended metadata (XMD) enables you to customize the formatting of dataset fields and their values in CRM Analytics dashboards and lenses. If you modify the XMD for a dataset, every UI visualization that uses the dataset shows the modified format.
products:
  - Health
release: "264"
---
# Set Up Dashboards

Upload extended metadata (XMD) files to make sure that all custom colors, labels, and quick actions are available for dashboards in Analytics for Health Cloud. Extended metadata (XMD) enables you to customize the formatting of dataset fields and their values in CRM Analytics dashboards and lenses. If you modify the XMD for a dataset, every UI visualization that uses the dataset shows the modified format.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Before starting this task, the dataflow must have finished running at least once.

1. Download the XMD files.
    1. From Setup, in the Quick Find box, enter Static, and then select **Static Resources**.
    2. Click **healthcloudwaveresources**.
    3. To download the resources .zip file, click **View File**.
    4. Extract the .zip file of XMD files.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note Record the location of the extracted files.
2. Update the datasets.
    1. From the App Launcher, find and open **Analytics Studio**.
    2. Under All Items, click the **Datasets** tab.
    3. Click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/dropdown.png) next to FinalDashboardDataset, and select **Edit**.
    4. Under Extended Metadata File, click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/dropdown.png) next to the FinalDashboardDataset.xmd.json file, and select **Replace**.
    5. From the downloaded and extracted zip folder, upload the FinalDashboardDataset file.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note The XMD file name corresponds with the dataset name.