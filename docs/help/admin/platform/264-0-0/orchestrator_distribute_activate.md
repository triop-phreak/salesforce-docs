---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 372aecefddeb6f88a10aa70197e915b7124b091edec66351d58b9fe5348d405c
title: Activate or Deactivate an Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_distribute_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_distribute_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d3bb2023b151938fdac3aa9a8ba84b2eebf933ccf08211dfd41dbbf5c45b3b9
description: You can have multiple versions of an orchestration in Salesforce, but only one version of each orchestration can be active at a time. You can activate or deactivate an orchestration in Flow Builder or from the orchestration’s detail page in Setup.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Activate or Deactivate an Orchestration

You can have multiple versions of an orchestration in Salesforce, but only one version of each orchestration can be active at a time. You can activate or deactivate an orchestration in Flow Builder or from the orchestration’s detail page in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d239689e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239689e64 ">To activate or deactivate an orchestration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239689e64 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239689e64 ">
              <span>To activate a record-triggered
                orchestration:</span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239689e64 ">View All Data</td>

          </tr>
        </tbody>
      </table>

When you activate an orchestration version, the previously activated version, if one exists, is deactivated. Any running orchestration continues to run using the version that it started with.

1. In Flow Builder, open the orchestration version.
2. On the button bar, click **Activate** or **Deactivate**.