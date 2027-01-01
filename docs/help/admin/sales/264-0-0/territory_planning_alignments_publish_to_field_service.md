---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a2b58e8721f3ca67cc57a08a24b512985b24b9ddc2620dc0dabe42bf43a4286
title: Publish Alignments to Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_alignments_publish_to_field_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_alignments_publish_to_field_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa80c22e6d2373ee884c45711e8c9eb43fdff8a4651b45c8dee4623439cf5c4d
description: Design and update map-based service territories for Field Service using Territory Planning. Service operations publish those territories in the form of alignments as service territory polygons.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Publish Alignments to Field Service

Design and update map-based service territories for Field Service using Territory Planning. Service operations publish those territories in the form of alignments as service territory polygons.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9937e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9937e77 ">To publish alignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9937e77 ">
              <p>Sales Planning Ops Analyst permission set</p>
              <p>AND</p>
              <p>Query for Datapipelines User for Sales Planning permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">SF Maps Territory Planning for Sales Planning permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the map, click **Publish**.
    
    ![Publish option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_publish_1.png)
2. Select **Field Service**, and click **Next**.
    
    ![Publish to field servive](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_publish_to_field_service_1.png)
3. Select the scope of what to publish.
    
    ![Publish to fsl options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_publish_to_field_service_2.png)
    
     
    | For Example, to Publish... | Select... |
    | --- | --- |
    | An entire alignment when you roll out a new plan | **Alignment** |
    | Your current focus when you change one area and want to publish those changes | **Focus** |
4. Select the level to publish. Children of the selected level are published along with the level. For example, your hierarchy is **Region** | **District** | **Territory**. When you publish a district, you also publish its territories.
5. Select which operating hours from Field Service to use for the new territories. Or add new operating hours.
6. Select whether to publish as new service territories or overwrite matching service territories.
7. Click **Publish**.