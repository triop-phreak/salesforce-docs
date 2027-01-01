---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 292e5206d40fc39f668537a2291684002475660747f6b730ac15ab86ac4cff4d
title: Activate the Energy Service Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_activate_the_energy_service_flows_for_experience_cloud_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_activate_the_energy_service_flows_for_experience_cloud_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db4e2a989d871dba404783b860e27d03c4b7201ac7d78a9c681bada5d1f998de
description: Automate your energy services by cloning and activating the installed template flow. Make sure that your default workflow user is set to an administrator before you clone the flow.
products:
  - Energy and Utilities
release: "264"
---
# Activate the Energy Service Flow

Automate your energy services by cloning and activating the installed template flow. Make sure that your default workflow user is set to an administrator before you clone the flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29355e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29355e72 ">To create, edit, and activate flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29355e72 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Process Automation Settings, and select **Process Automation Settings**.
2. For **Default Workflow User**, select an admin.
3. Save your changes.
4. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
5. Open the managed-installed version of the **Activate Energy Service** flow.
6. Click **Save As** and then select **A New Flow**.
7. Enter a flow label and name.
8. Save and activate your flow.
9. Return to the Flows list view, and repeat the cloning and activation steps for the **Setup Energy Service** platform event-triggered flow.