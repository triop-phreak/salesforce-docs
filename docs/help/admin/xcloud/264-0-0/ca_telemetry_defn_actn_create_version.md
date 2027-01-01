---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 225bc70e343ce2708e2eb1503ce68838ff9332ef3c17c735f397d3d171187e7d
title: Create a Telemetry Action Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_telemetry_defn_actn_create_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_actn_create_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb66740539fdcb9dea8fbd78b3ffbe7dda6a9da66c9a1001cbff01123035c47d
description: Store the actions to be taken on a connected asset in telemetry action definitions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Telemetry Action Definition

Store the actions to be taken on a connected asset in telemetry action definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2820e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2820e72 ">To create and update Telemetry Action Definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2820e72 ">Telemetry Definition and Action Management Designer</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter and select **Telemetry Definition and Action Management**.
2. Go to the Action Definition tab.
3. Click **New Action Definition**.
4. Enter an action name and description.
5. For Telemetry Definition Version ID, search for and select your telemetry definition version.
    
    The telemetry definition version should be in active status.
6. For Execution Procedure, search for and select a flow or flow orchestrator.
    
    Users can use the predefined flow Fulfill Telemetry Action Request for Connected Services.
7. Save your changes.