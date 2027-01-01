---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8abdf3345a29297a8e2ae96b403c8852e72deec199d962d66ba6bfe7a65120c
title: Create Product Limit Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_wallet_create_product_limit_alert.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_wallet_create_product_limit_alert.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00f691db8da717cb687e91802fbf6e62a16d47292dcfbe8a3c77e5f19111463d
description: Creates alerts when product limit utilization reaches or exceeds configured threshold percentages. This action evaluates current utilization against the specified thresholds and creates Utilization Alert records when thresholds are breached.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create Product Limit Alert

Creates alerts when product limit utilization reaches or exceeds configured threshold percentages. This action evaluates current utilization against the specified thresholds and creates Utilization Alert records when thresholds are breached.

## Set Input Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d204650e41">Field</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d204650e44">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204650e41 ">Product Limits</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204650e44 ">
              <p style="margin-bottom:0;">Required. Comma-separated list of product limit developer names to monitor. Multiple
                limits can be monitored in a single action call.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204650e41 ">Utilization Thresholds (%)</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204650e44 ">Required. Comma-separated list of threshold percentages (0-100) at which to create
              alerts. When utilization reaches or exceeds a threshold, an alert is created. You can
              configure multiple thresholds. Default thresholds are 80 and 100.</td>

          </tr>
        </tbody>
      </table>

## Set Output Values

 
| Field | Description |
| --- | --- |
| Created Alert IDs | List of Utilization Alert (TenantConsumptionAlert) record IDs created. The array is empty if no new alerts were created (utilization below all thresholds or alerts already exist for crossed thresholds). |
| isSuccess | Indicates whether the alert was created (`true`) or not (`false`). |
| errors | Array of error objects if the action failed. Each error includes an error code and message. |

## Usage

This action is designed to be used in Salesforce Flows to automatically monitor product limits and create alerts when thresholds are crossed.

Alert behavior:

- The trigger value in the alert contains the threshold that was crossed and not the actual utilization value.
- When utilization crosses multiple thresholds in a single evaluation, the action creates one alert per crossed threshold.
- Duplicate prevention: If an Active alert already exists for a given limit and threshold combination, no duplicate alert is created.
- Auto-clearing: When utilization falls below a threshold, the corresponding Active alert is automatically marked as Cleared, allowing it to trigger again if the threshold is crossed in the future.
- Each alert is a Utilization Alert (TenantConsumptionAlert) record with alert type PRODUCT\_LIMIT and trigger type THRESHOLD\_PERCENT.

#### See Also

- [_Object Reference_: TenantConsumptionAlert](https://developer.salesforce.com/docs/atlas.en-us.262.0.object_reference.meta/object_reference/sforce_api_objects_tenantconsumptionalert.htm)
- [_Salesforce Help_: Manage Product Limits Alerts and Notifications](https://help.salesforce.com/s/articleView?id=xcloud.wallet_product_limits_alerts_manage.htm&language=en_US)