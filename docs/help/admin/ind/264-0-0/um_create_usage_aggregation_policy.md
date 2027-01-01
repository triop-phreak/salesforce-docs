---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea6561aeb13b763b645b3897c80f5d8bc4ad21d8cc0647b947626095a54bbacf
title: Create Usage Aggregation Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_create_usage_aggregation_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_create_usage_aggregation_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db79544812e363c2541093016676b9afd3569473c49de56a8a6de120ce531222
description: Define the method used to aggregate consumption of a usage resource over a period.
products:
  - Revenue Cloud
release: "264"
---
# Create Usage Aggregation Policy

Define the method used to aggregate consumption of a usage resource over a period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82990e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82990e61 ">To create usage aggregation policies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82990e61 ">Usage Management Designer</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Usage Aggregation Policies**.
2. Click **New**.
3. Enter a name and a unique identifier code.
4. Select an accumulation method.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d82990e88-option" id="d82990e90">Sum</th><td style="vertical-align:top;" headers="d82990e88-desc d82990e90">Aggregates all events in the specified accumulation period.</td></tr><tr class=""><th style="vertical-align:top;" headers="d82990e88-option" id="d82990e95">Peak</th><td style="vertical-align:top;" headers="d82990e88-desc d82990e95">Finds the entry with the maximum consumption within the specified accumulation period.</td></tr></tbody></table>
5. Select a usage accumulation period.
6. Select a status.
    
    |  |  |
    | --- | --- |
    | Draft | Indicates that this record is still open for modifications. This is the default value. |
    | Active | Indicates that Usage Management is using this record for resource consumption calculations and you can make limited modifications. |
    | Inactive | Indicates that the record is not in use. |
7. Save your changes.