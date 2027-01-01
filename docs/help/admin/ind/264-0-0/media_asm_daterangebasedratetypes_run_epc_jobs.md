---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 813eba9dd4d61ec78ae15eeed1d1526495ec438e15fff4f7e7bc9aac7ea4e699
title: Run EPC Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_daterangebasedratetypes_run_epc_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_daterangebasedratetypes_run_epc_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e263d1e25f251860122e683b8b60826e41d8df7a6a48ab81d04192d0fbccd9ae
description: Before your pricing updates apply in the org, you must run the Product Hierarchy Maintenance and Clear Managed Platform Cache EPC jobs in your Advertising Sales Management org.
products:
  - Media
release: "264"
---
# Run EPC Jobs

Before your pricing updates apply in the org, you must run the Product Hierarchy Maintenance and Clear Managed Platform Cache EPC jobs in your Advertising Sales Management org.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94651e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94651e53 ">To use Enterprise Product Catalog (EPC) advanced features </td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94651e53 ">EPCAdminUser</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Vlocity CMT Administration**.
2. Under Admin Console, click **Maintenance Jobs**.
3. Run these maintenance jobs sequentially and wait for each job to complete before starting the next job.
    
    - Product Hierarchy Maintenance
    - Clear Managed Platform Cache