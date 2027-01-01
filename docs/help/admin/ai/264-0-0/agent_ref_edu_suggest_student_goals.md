---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e0efc03ca5be675b7b321bfc7fda013daaa0c79a747e60588358f39e3db6b9b
title: Education Cloud | Suggest Student Goals (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_edu_suggest_student_goals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_edu_suggest_student_goals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20dd9435048523f651db659966aa177aab49f12637e724a54fec349dcd79ef56
description: Generates personalized, actionable goals for a student based on their profile, preferences, and assessments, supporting their personal growth, skill development, and career readiness.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Education Cloud | Suggest Student Goals (Beta)

Generates personalized, actionable goals for a student based on their profile, preferences, and assessments, supporting their personal growth, skill development, and career readiness.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Education add-on or included in Agentforce 1 Education Edition. Requires each user to have the Agentforce for Education add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d176200e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176200e70 ">For advisors to use Education Cloud:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176200e70 ">
            <p>Education Cloud Full Access</p>
            <p>OR</p>
            <p>Education Cloud - Limited Access</p>
            <p>OR</p>
            <p>Education Cloud - Guest Access</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Agentforce for Education Cloud</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176200e70 ">For students to use Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176200e70 ">Education Cloud for Experience Cloud User</td>

        </tr>
      </tbody>
    </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_example.png)

Example

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Student Goals Agent is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">SuggestStudentGoals</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr></tbody></table>

## Guidelines and Considerations

The product is available only in English and is not supported in other languages.