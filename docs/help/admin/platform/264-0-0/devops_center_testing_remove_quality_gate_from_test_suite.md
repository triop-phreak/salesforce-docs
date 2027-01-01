---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af98ba9f6d8d9efc407c42a51e1e5ea8d7e25536971223d62b83c17064f1f33d
title: Remove a Quality Gate from a Test Suite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_testing_remove_quality_gate_from_test_suite.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_remove_quality_gate_from_test_suite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a78a1097292fb658e9b901182def7064e11c30286b1e2a9c8a73838c69bfbec2
description: Detach a quality gate rule from a test suite to remove the enforcement criteria for that suite.
products:
  - Salesforce Platform
release: "264"
---
# Remove a Quality Gate from a Test Suite

Detach a quality gate rule from a test suite to remove the enforcement criteria for that suite.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12304e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12304e92 ">To remove a quality gate from a test suite:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12304e92 ">Lifecycle Center Testing Manager</td>

          </tr>
        </tbody>
      </table>

Remove a quality gate from a test suite within a pipeline stage when it's no longer needed for that stage. Removing the assignment stops enforcement for that stage only — the quality gate rule itself remains available to assign elsewhere.

1. From the pipeline view, select the **Tests** tab.
2. On the stage card, locate the quality gate you want to remove.
3. From the dropdown next to the quality gate, click **Remove**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note Removing a quality gate assignment stops enforcement at this stage only. The quality gate rule remains available to assign to other stages.

#### See Also

- [Create a Quality Gate Rule](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_create_quality_gate_rule.htm&release=264.0.0&type=5 "Define a quality gate rule that sets the pass threshold, severity limits, or essential test requirements for a test suite.")
- [Add a Quality Gate to a Test Suite](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_add_quality_gate_to_test_suite.htm&release=264.0.0&type=5 "Attach a quality gate rule to a test suite to enforce pass criteria before work items can be promoted.")