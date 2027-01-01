---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6202cd34c403534c581385165420b1ac17a98879f1bf06d0b56b523279bfcb89
title: "Option One: Upgrading Schema with Downtime"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_option_oneupgrading_schema_with_downtime_25937.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_option_oneupgrading_schema_with_downtime_25937.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 689bac519f36655fd66e38e045e4d7ba0df87d9a301b286f2e11f3a4c8ad9415
description: This procedure is recommended for orgs that can have downtime during the upgrade.
products:
  - Communications Cloud
  - Media Cloud
  - Energy Utilities
release: "264"
---
# Option One: Upgrading Schema with Downtime

This procedure is recommended for orgs that can have downtime during the upgrade.

To upgrade your schema with downtime, perform the following steps in order:

1. Go to the **Vlocity CMT Administration** tab and click **Enable Features**.
    
    ![Enable Features is a link on the Vlocity CMT Administration page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/schema_enable.png)
2. Enable **V2 Attribute Model**.
    
    ![Under Enable Features, V2 Attribute Model is enabled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/schema_v2_enabled.png)
3. Go back to the **Vlocity CMT Administration** dashboard and click **Upgrade Jobs**.
    
    ![Upgrade Jobs is a link on the Vlocity CMT Administration page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/schema_upgrade_jobs.png)
4. Next to the Product Attributes Conversion Job, click **Start**. This job adds and populates the new fields for Product records.
    
    ![Product Attributes Conversion is a link on the Upgrade Jobs page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/schema_product_attributes.png)
5. Under **Line Item Attributes Conversion**, enter the line item objects that are used in your org, and click **Start** to run the Line Item Attributes Conversion. The job must be run for each type of line item in your org. Possible values for the job include: **OrderItem**, **QuoteLineItem**, **OpportunityLineItem**, and **Asset**.
    
    ![Line Item Attributes Conversion is a link on the Upgrade Jobs page. The line item type is Asset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/schema_line_item.png)
6. Go to the **Field Mapper** tab.
7. Select the following **Source Object** mapping: **Opportunity Product**.
8. Select the following **Destination Object** mapping: **Quote Line Item**.
9. Click **Load Settings**.
    
    ![The Load Settings button in the field Mapper is below the Source Object and Destination Object fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/schema_load_settings.png)
10. At the bottom of the **Fields Map** click **Add**.
11. In the new field click **Select**, select **vlocity\_cmt\_\_AttributeMetadataChanges\_\_c** and click **Save**.
12. At the bottom of the **Fields Map**, click **Add**.
13. In the new field click **Select**, select **vlocity\_cmt\_\_AttributeSelectedValues\_\_c** and click **Save**.
14. Repeat steps **7-12** replacing the **Source Object** and **Destination Object** for each of the following mappings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d140754e214">
                  <p style="margin-bottom:0;">Source Object</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d140754e219">
                  <p style="margin-bottom:0;">Destination Object</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d140754e214 ">
                  <p style="margin-bottom:0;">Quote Line Item</p>
                </td>
                <td data-label="Destination Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d140754e219 ">
                  <p style="margin-bottom:0;">Order Product</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d140754e214 ">
                  <p style="margin-bottom:0;">Order Product</p>
                </td>
                <td data-label="Destination Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d140754e219 ">
                  <p style="margin-bottom:0;">Asset</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d140754e214 ">
                  <p style="margin-bottom:0;">Asset</p>
                </td>
                <td data-label="Destination Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d140754e219 ">
                  <p style="margin-bottom:0;">Order Product</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d140754e214 ">
                  <p style="margin-bottom:0;">Asset</p>
                </td>
                <td data-label="Destination Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d140754e219 ">
                  <p style="margin-bottom:0;">Quote Line Item</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d140754e214 ">
                  <p style="margin-bottom:0;">Quote Line Item</p>
                </td>
                <td data-label="Destination Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d140754e219 ">
                  <p style="margin-bottom:0;">Opportunity Product</p>
                </td>
              </tr>
            </tbody>
          </table>