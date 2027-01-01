---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fba048eb97ca6bfaba084a8bc7f66631b89ce2acf0dc4ce08b6411316d081f8
title: Create Visits Automatically
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_automatic_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_automatic_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b19c552a9573ea840bd26f33efc62f1964f94ba1289d12836d28ba88c218c01
description: You can plan automatic visits for the current week and the subsequent week.
products:
  - Consumer Goods
release: "264"
---
# Create Visits Automatically

You can plan automatic visits for the current week and the subsequent week.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d1030e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1030e53 ">To create visits from the mobile app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1030e53 ">CGCloud Sales User OR CGCloud Retail Sales User AND CGCloud Retail User</td>

          </tr>
        </tbody>
      </table>

The planning modes that are available for automatic visit planning are:

- **Start Week**: Visits are planned for a specified frequency from a specified start week. After the end of the financial year, planning again begins with the start week.
- **Start Week Year**: Visits are planned for a specified frequency from a specified start week. The system considers the start week every time from the initial year of visit creation.
- **Last Visit & Frequency**: Visits are planned based on the last successfully completed visit and specified frequency. If there's no last planned visit, the system creates visits based on the Start Week algorithm.

1. From the calendar, tap ![Menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/cg_retail_three_dot_core.png), and then select **Automatic Planning**.
2. Tap **Plan Visits**.