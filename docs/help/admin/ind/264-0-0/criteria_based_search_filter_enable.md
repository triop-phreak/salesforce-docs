---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a97ffcc3d9429868ca14b134a799d8515314e29bf295680c34836fe2dbb29bd
title: Enable Criteria-Based Search and Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/criteria_based_search_filter_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91df5131cd11e81be5f05191a6badc2268891d9a6649c4e607a98334fd178cb2
description: Turn on the settings to configure and use Criteria-Based Search and Filter.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable Criteria-Based Search and Filter

Turn on the settings to configure and use Criteria-Based Search and Filter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, Nonprofit Cloud for Grantmaking, and Public Sector Solutions. View edition availability. <a href="https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_editions_perms.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and required permissions for Criteria-Based Search and Filter.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3097e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3097e67 ">To turn on criteria-based search and filter and data pipelines:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3097e67 ">
              <p>Criteria-Based Search and Filter permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Pipelines Base User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Criteria, and then select **Criteria-Based Search and Filter**.
2. Turn on **Criteria-Based Search and Filter (CBSF)**.
3. Turn on **CBSF Any Word Search** to search inventory using any part of a word.
4. From Setup, in the Quick Find box, enter Data Pipelines, and then select **Get Started**.
5. Turn on **Data Pipelines**.

Enable other features that give you access to the source objects used in the search. For example:

- In Automotive Cloud, if you’re using Criteria-Based Search and Filter for configuring vehicle inventory search, enable Automotive.
- In Health Cloud, if you’re using it to configure provider search in Health Cloud, enable Standard Provider Search Data Sync and set up healthcare practitioner and facility data.
- In Public Sector Solutions, if you’re using it to configure provider search in Public Sector Solutions, enable provider, program, and benefit management settings.