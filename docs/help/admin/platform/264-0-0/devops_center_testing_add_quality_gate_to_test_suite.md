---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d8e3e791c12ef26b17878b34874c3e0fee127ddfd5ed95720ac1c697467395c
title: Add a Quality Gate to a Test Suite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_testing_add_quality_gate_to_test_suite.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_add_quality_gate_to_test_suite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e8e636fbea902d01cef62b3aed1d7d4b062293150e76b173df69a62f15b7502
description: Attach a quality gate rule to a test suite to enforce pass criteria before work items can be promoted.
products:
  - Salesforce Platform
release: "264"
---
# Add a Quality Gate to a Test Suite

Attach a quality gate rule to a test suite to enforce pass criteria before work items can be promoted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16965e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16965e92 ">To add a quality gate to a test suite:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16965e92 ">Lifecycle Center Testing Manager</td>

          </tr>
        </tbody>
      </table>

Assign a quality gate to a test suite within a pipeline stage to begin enforcement. Once assigned, the gate evaluates every test run for that suite automatically.

1. From the pipeline view, select the **Tests** tab.
2. On the stage card, click **Add Gate** for the event.
3. In the Add Quality Gates window, select the quality gate you want to assign.
4. Click **Add**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note Once a quality gate is assigned to a test suite at a stage, it can be removed or deleted from that stage.

#### See Also

- [Create a Quality Gate Rule](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_create_quality_gate_rule.htm&release=264.0.0&type=5 "Define a quality gate rule that sets the pass threshold, severity limits, or essential test requirements for a test suite.")
- [Remove a Quality Gate from a Test Suite](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_remove_quality_gate_from_test_suite.htm&release=264.0.0&type=5 "Detach a quality gate rule from a test suite to remove the enforcement criteria for that suite.")