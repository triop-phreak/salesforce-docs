---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1332c8538a5542b1e4ba9128072bb1ff7cf1707a45d7d9490cee5d156b86d991
title: Create License Utilization Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_wallet_create_license_utilization_alert.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_wallet_create_license_utilization_alert.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdc57a572c958f18a60a3f2221c725d41335aa52d791f33015d12411fdc0ae1f
description: Sends a notification to specified users when license utilization reaches or exceeds a specified threshold.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create License Utilization Alert

Sends a notification to specified users when license utilization reaches or exceeds a specified threshold.

## Set Input Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d318893e41">Field</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d318893e44">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d318893e41 ">License Names</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d318893e44 ">
              <p style="margin-bottom:0;">Required. A list of license names. These names are identical to how they appear in the
                Digital Wallet License Utilization tab. Maximum of 50 licenses can be processed per
                request.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d318893e41 ">License Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d318893e44 ">Required. Indicates the type of licenses supported. Valid values:
              <code>UserLicense</code>, <code>PermissionSetLicense</code>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d318893e41 ">Alert Trigger Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d318893e44 ">Required. The type of alert being triggered:
              <code>ThresholdPercent</code>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d318893e41 ">Alert Trigger Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d318893e44 ">Required. The <code>ThresholdPercent</code> that triggers the alert.</td>

          </tr>
        </tbody>
      </table>

## Set Output Values

 
| Field | Description |
| --- | --- |
| Message | An explanation of why the alert wasn’t created, or a success message indicating how many alerts were created. |
| Created Alert IDs | A list of record IDs for the alerts that were created. Maximum of 50 alerts can be processed per request. |

## Usage

Use Create License Utilization Alert to proactively monitor license consumption in your Salesforce organization. This action allows you to:

- Monitor both user licenses and permission set licenses.
- Set up automated alerts when usage reaches specified thresholds.
- Prevent license shortages by triggering notifications before running out.
- Process up to 50 licenses in a single request.

#### See Also

- [_Object Reference_: TenantConsumptionAlert](https://developer.salesforce.com/docs/atlas.en-us.262.0.object_reference.meta/object_reference/sforce_api_objects_tenantconsumptionalert.htm)
- [_Salesforce Help_: Manage License Utilization Threshold Alerts and Notifications](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_manage.htm&language=en_US)