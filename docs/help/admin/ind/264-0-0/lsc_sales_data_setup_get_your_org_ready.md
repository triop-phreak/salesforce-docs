---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d162c01707d5e636862a133b6f7ee8aeeafb6f14ac3c675cdca8a8fddcd03e5
title: Get Your Org Ready for Sales Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sales_data_setup_get_your_org_ready.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sales_data_setup_get_your_org_ready.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 826c1d4ed334a62516af6ae98955d1dda932eaeb2a087270b8fe8bdc5aace3a0
description: Before you configure and use Sales Data reports, complete these required setup tasks.
products:
  - Life Sciences
release: "264"
---
# Get Your Org Ready for Sales Data

Before you configure and use Sales Data reports, complete these required setup tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d169736e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169736e68 ">To complete the prerequisite setup tasks for Sales Data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169736e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169736e68 ">To create data streams</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169736e68 ">Data Cloud Architect</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169736e68 ">To use Data 360</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169736e68 ">Data Cloud User</td>

          </tr>
        </tbody>
      </table>

1. Set up territories. See [Get Your Org Ready for the Customer Engagement Managed Package](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.").
2. Create Account records.
3. Create Product2 records.
4. Create LifeSciMarketableProduct records.
5. Create LifeSciMarketableProduct records with the type Market.
6. Create HealthcareProvider records.
7. Create Life Science Drug Prescription Data records.
8. Create Life Science Drug Distribution Data records.
9. Set up Territory Geo Assignment rules.
10. Set up Data 360 for drug distribution data and drug prescription data.
    - Create a data stream and ingest sales data.
    - Transform the data lake object.
    - Map the data to the data model object. See [Sales Data DMO Fields](https://help.salesforce.com/s/articleView?id=ind.lsc_sales_data_dmo_mapping.htm&release=264.0.0&type=5 "Map each source record to the drug prescription or drug distribution data model object (DMO). Both the Sales Data component and the Territory Sales Data component read these fields. The chart doesn't load unless the mapped fields match the component properties.").