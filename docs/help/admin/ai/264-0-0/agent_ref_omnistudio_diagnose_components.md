---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9a17e74304734c9ec48047ba66b14e0e23fcf25d7116dc33297b03d580348a1
title: Omnistudio | Diagnose Components (Pilot)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_omnistudio_diagnose_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_omnistudio_diagnose_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4d4b8a0aa3e7b9b62cd139a28ac90f7f979b216c3f7249a76d77108b8762a1c
description: Diagnoses Omnistudio components, namely, Flexcards, Omniscripts, Integration Procedures, and Data Mappers. Identifies potential warnings and errors that may occur at runtime and provides information about how to fix them.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Omnistudio | Diagnose Components (Pilot)

Diagnoses Omnistudio components, namely, Flexcards, Omniscripts, Integration Procedures, and Data Mappers. Identifies potential warnings and errors that may occur at runtime and provides information about how to fix them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d135362e77">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135362e80">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d135362e77 d135362e80 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Get Org Objects is a pilot service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;"><code>omniScriptDiagnostic</code></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;">If you haven’t set up and configured Data 360, see <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_customer360_lm.htm&amp;language=en_US&amp;type=5" target="_blank">Data 360 Features and Learning Path</a>.</td></tr></tbody></table>

## Guidelines and Considerations

- Some potential errors or issues aren't flagged via this action. For instance, access issues, issues resulting due to inherent performance limits in various environments, and so on. Only configuration issues within an Omnistudio designer are identified.