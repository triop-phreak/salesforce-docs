---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da64d282ce265f1b1464cba30d13fe746783bb64ec03a3a4c82e32a5ca87420c
title: Configure Business Unit Filters for DLOs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/configure_dlo_filters_for_bu.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.configure_dlo_filters_for_bu.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e1fa58b19a15d813e2616a2b9c7765b7b7329642fec0b541e674716512ab39a
description: To make sure that a business unit’s data is available only in its data space and supports accurate segmentation and analytics, add business unit filters for marketing Data Lake Objects (DLOs) automatically. Filters are appended to your existing filters with the BusinessUnitId or DataSpaceId field by using an OR condition. Filters aren’t added to existing DLO filters with an AND condition.
products:
  - Marketing
release: "264"
---
# Configure Business Unit Filters for DLOs

To make sure that a business unit’s data is available only in its data space and supports accurate segmentation and analytics, add business unit filters for marketing Data Lake Objects (DLOs) automatically. Filters are appended to your existing filters with the `BusinessUnitId` or `DataSpaceId` field by using an OR condition. Filters aren’t added to existing DLO filters with an AND condition.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d77954e53">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77954e53 ">To create DLO filters: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77954e53 ">
              <p>Marketing Cloud Admin </p>
              <p>AND</p>
              <p style="margin-bottom:0;"><span>Data Cloud Architect</span> permission sets</p>
            </td>

          </tr>
        </tbody>
      </table>

To view analytics from across business units or your entire enterprise, you can add filters that aggregate data from multiple or all business units. If you don’t use any filters, the DLOs include data from all business units. The business units still maintain their own fully partitioned campaigns and content.

1. From Setup, in the Quick Find box, enter Business Units and select it.
2. From the Business Units list page, select a business unit.
3. In the Business Unit Data Alignment section, click **Add DLO Filters**.
4. Review the DLO filters to be added with the `BusinessUnitId` or `DataSpaceId` field.
    
    Any DLO filters with an AND condition are skipped from automated filtering.
5. Click **Add Filter**.
    
    Adding filters can take a few seconds.
6. To view the added filters in Data 360, click **Go to this Data Space**.

- **[DLOs Supported for Automated Filtering in Business Units](https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_dlos_supported_for_automated_filtering.htm&release=264.0.0&type=5)**  
    Automated filters are supported for several DLOs in business units.