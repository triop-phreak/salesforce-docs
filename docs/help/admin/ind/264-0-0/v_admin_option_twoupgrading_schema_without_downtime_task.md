---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea691119f0067c424fb0264a357ab7a99008802a22b1ba821c528655b14aef17
title: "Option Two: Upgrading Schema Without Downtime"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_option_twoupgrading_schema_without_downtime_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_option_twoupgrading_schema_without_downtime_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4623314a59bdf20022c72dde8e916a5aef817637a8d4963a99646fd9dab3ef38
description: This procedure is recommended for orgs that cannot allow downtime during the upgrade.
products:
  - Communications Cloud
  - Media Cloud
  - Energy Utilities
release: "264"
---
# Option Two: Upgrading Schema Without Downtime

This procedure is recommended for orgs that cannot allow downtime during the upgrade.

To upgrade the schema without downtime, perform the following steps:

1. Go to the **Vlocity CMT Administration** tab and click **Upgrade Jobs**.
    
    ![Upgrade Jobs is a link on the Vlocity CMT Administration page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/schema_upgrade_jobs.png)
2. Next to the **Product Attributes Conversion** job, click **Start**. This job adds and populates the new fields for Product records.
3. Go to the **Field Mapper** tab.
4. Select the following **Source Object** mapping: **Opportunity Product**.
5. Select the following **Destination Object** mapping: **Quote Line Item**.
6. Click **Load Settings**.
    
    ![The Load Settings button in the field Mapper is below the Source Object and Destination Object fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/schema_load_settings.png)
7. At the bottom of the **Fields Map** click **Add**.
8. In the new field click **Select**, select **vlocity\_cmt\_\_AttributeMetadataChanges\_\_c** and click **Save**.
9. At the bottom of the **Fields Map** click **Add**.
10. In the new field click **Select**, select **vlocity\_cmt\_\_AttributeSelectedValues\_\_c** and click **Save**.
11. Repeat steps **4-10** replacing the **Source Object** and **Destination Object** for each of the following mappings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147390e148">
                  <p style="margin-bottom:0;">Source Object</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147390e153">
                  <p style="margin-bottom:0;">Destination Object</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d147390e148 ">
                  <p style="margin-bottom:0;">Quote Line Item</p>
                </td>
                <td data-label="Destination Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d147390e153 ">
                  <p style="margin-bottom:0;">Order Product</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d147390e148 ">
                  <p style="margin-bottom:0;">Order Product</p>
                </td>
                <td data-label="Destination Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d147390e153 ">
                  <p style="margin-bottom:0;">Asset</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d147390e148 ">
                  <p style="margin-bottom:0;">Asset</p>
                </td>
                <td data-label="Destination Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d147390e153 ">
                  <p style="margin-bottom:0;">Order Product</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d147390e148 ">
                  <p style="margin-bottom:0;">Asset</p>
                </td>
                <td data-label="Destination Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d147390e153 ">
                  <p style="margin-bottom:0;">Quote Line Item</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d147390e148 ">
                  <p style="margin-bottom:0;">Quote Line Item</p>
                </td>
                <td data-label="Destination Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d147390e153 ">
                  <p style="margin-bottom:0;">Opportunity Product</p>
                </td>
              </tr>
            </tbody>
          </table>
12. Go back to the **Vlocity CMT Administration** dashboard and click **CPQ Configuration Setup**.
    
    ![CPQ Configuration Setup is a link on the Vlocity CMT Administration page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/schema_cpq_config.png)
13. Add the following key/value pair: ValidateAndUpgradeV2Attributes = true.
    
    ![​ValidateAndUpgradeV2Attributes​​ is set to true.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/schema_validate.png)
14. Go to the **Vlocity CMT Administration** tab and click **Enable Features**.
    
    ![Enable Features is a link on the Vlocity CMT Administration page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/schema_enable.png)
15. Enable the **V2 Attribute Model**.
    
    ![Under Enable Features, V2 Attribute Model is enabled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/schema_v2_enabled.png)
16. Go back to the **Vlocity CMT Administration** dashboard and click **Upgrade Jobs**.
    
    ![Upgrade Jobs is a link on the Vlocity CMT Administration page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/schema_upgrade_jobs.png)
17. Under **Line Item Attributes Conversion**, enter the Line Item objects that are used in your org, and click **Start** to run the Line Item Attributes Conversion job. The job must be run for each type of Line Item in your org. Possible values for the job include: **OrderItem**, **QuoteLineItem**, **OpportunityLineItem**, and **Asset**.
    
    ![Line Item Attributes Conversion is a link on the Upgrade Jobs page. The line item type is Asset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/schema_line_item.png)