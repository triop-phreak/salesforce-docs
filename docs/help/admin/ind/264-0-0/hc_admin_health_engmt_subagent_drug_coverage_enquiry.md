---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3302e500599a20df604a5e7f29375f5ade873532d5b6b33fa1460c658b84feca
title: "Subagent: Drug Coverage Inquiry"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_health_engmt_subagent_drug_coverage_enquiry.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_subagent_drug_coverage_enquiry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76d4f156a8deb6b9dd3ea52bdd8110cc14f6a1de746c9e219a5f9afa35be4f5b
description: Answers plan-level drug formulary questions using PDex FHIR-aligned, CMS-compliant APIs. Members get coverage, alternatives, authorization rules, and cost-tier details from public formulary data.
products:
  - Health
release: "264"
---
# Subagent: Drug Coverage Inquiry

Answers plan-level drug formulary questions using PDex FHIR-aligned, CMS-compliant APIs. Members get coverage, alternatives, authorization rules, and cost-tier details from public formulary data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Health Cloud and Agentforce for Health Cloud add-on licenses</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <tbody><tr class="">
          <td class="slds-cell-wrap">API Name</td>
          <td class="slds-cell-wrap">DrugCoverageInquiry</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">Included Agent Actions</td>
          <td class="slds-cell-wrap">
            <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_hc_execute_generic_emr_request.htm&amp;language=en_US&amp;type=5" target="_blank">Execute Generic EMR Request</a></p>
          </td>
        </tr>
      </tbody></table>

## Examples of Utterances That Trigger This Subagent

- "What tier is atorvastatin on this plan's formulary?"
- "Does this plan require prior authorization or step therapy for Ozempic?"
- "What lower-cost alternatives are on the formulary for Eliquis?"