---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97baf51f74ffe208cdbde745a537c0f02dbbc7a277376f6bd7fc4d36833dda18
title: Overview of Integrated Application Guided Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_bm_integrated_application_guided_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_bm_integrated_application_guided_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a99790c97fe8d41d9bee8093f7291f8679b074784e736855f27baa45646fe3e
description: The Integrated Application guided flow gives public-assistance applicants and their representatives a streamlined, single application process on an Experience Cloud site. Applicants can apply for benefit programs such as the Supplemental Nutrition Assistance Program (SNAP) and Low-Income Home Energy Assistance Program (LIHEAP), evaluate their eligibility, and submit their information in one continuous experience.
products:
  - Public Sector
release: "264"
---
# Overview of Integrated Application Guided Flow

The Integrated Application guided flow gives public-assistance applicants and their representatives a streamlined, single application process on an Experience Cloud site. Applicants can apply for benefit programs such as the Supplemental Nutrition Assistance Program (SNAP) and Low-Income Home Energy Assistance Program (LIHEAP), evaluate their eligibility, and submit their information in one continuous experience.

This guided flow is designed for public sector administrators, consultants, and site builders setting up benefit intake portals. The underlying artifacts are managed in Omnistudio—including Omniscripts, Integration Procedures, Expression Sets, and Data Mappers. You can deploy the flow to your public portal by adding the Omniscript component in Experience Builder. The out-of-the-box artifacts are fully customizable, allowing you to use them as-is or clone and extend them in Omniscript Builder to align with your agency’s specific intake questions, branding, and business logic.

## Applicant Journey

On your Experience Cloud portal, applicants or their representatives walk through a sequence of guided screens to:

- Enter household and member details. Captures information for the head of household and all household members—including personal details, income, expenses, and assets—using dedicated sub-scripts.
- Evaluate benefit eligibility. Runs eligibility rule sets (Expression Sets) for programs like SNAP and LIHEAP, displays the benefits the household qualifies for, and allows applicants to adjust their selections.
- Provide program-specific information. Captures additional intake questions required for SNAP and LIHEAP, layering them directly on top of the household data within the flow steps.
- Acknowledge and submit the application. Captures the applicant's signature and consent, acknowledges terms, and sends the single integrated application for review.

All intake questions are captured directly within the Omniscript steps; standalone assessment questions aren't used. For more details, see [Integrated Application Guided Flow Components](https://help.salesforce.com/s/articleView?id=ind.aps_bm_integrated_application_guided_flow_components.htm&type=5&language=en_US)

The guided flow is composed of standard Omnistudio artifacts that orchestrate data capture, eligibility evaluation, and submission:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60372e71">Artifact</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60372e74">Count</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60372e77">What it is</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d60372e71 ">
              <p style="margin-bottom:0;">Omniscripts</p>
            </td>

            <td data-label="Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d60372e74 ">
              <p style="margin-bottom:0;">9</p>
            </td>

            <td data-label="What it is" class="slds-cell-wrap" style="vertical-align:top;" headers="d60372e77 ">
              <p style="margin-bottom:0;">The guided UI pages that applicants navigate.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d60372e71 ">
              <p style="margin-bottom:0;">APIs</p>
            </td>

            <td data-label="Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d60372e74 ">
              <p style="margin-bottom:0;">3</p>
            </td>

            <td data-label="What it is" class="slds-cell-wrap" style="vertical-align:top;" headers="d60372e77 ">
              <p style="margin-bottom:0;">Server endpoints for data, eligibility, and amounts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d60372e71 ">
              <p style="margin-bottom:0;">Expression Sets</p>
            </td>

            <td data-label="Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d60372e74 ">
              <p style="margin-bottom:0;">2</p>
            </td>

            <td data-label="What it is" class="slds-cell-wrap" style="vertical-align:top;" headers="d60372e77 ">
              <p style="margin-bottom:0;">The LIHEAP and SNAP eligibility rule sets.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d60372e71 ">
              <p style="margin-bottom:0;">Integration Procedures</p>
            </td>

            <td data-label="Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d60372e74 ">
              <p style="margin-bottom:0;">28</p>
            </td>

            <td data-label="What it is" class="slds-cell-wrap" style="vertical-align:top;" headers="d60372e77 ">
              <p style="margin-bottom:0;">Server-side processes that handle data orchestration and run business logic
                behind the Omniscripts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d60372e71 ">
              <p style="margin-bottom:0;">Data Mappers</p>
            </td>

            <td data-label="Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d60372e74 ">
              <p style="margin-bottom:0;">41</p>
            </td>

            <td data-label="What it is" class="slds-cell-wrap" style="vertical-align:top;" headers="d60372e77 ">
              <p style="margin-bottom:0;">Data mapping helpers that read, transform, and write Salesforce record data for
                Integration Procedures.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Artifact" class="slds-cell-wrap" style="vertical-align:top;" headers="d60372e71 ">
              <p style="margin-bottom:0;">Entities, Assessment Questions</p>
            </td>

            <td data-label="Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d60372e74 ">
              <p style="margin-bottom:0;">0, 0</p>
            </td>

            <td data-label="What it is" class="slds-cell-wrap" style="vertical-align:top;" headers="d60372e77 ">
              <p style="margin-bottom:0;">NIL</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Integrated Application Guided Flow Components](https://help.salesforce.com/s/articleView?id=ind.aps_bm_integrated_application_guided_flow_components.htm&release=264.0.0&type=5)**  
    Public Sector includes these Omnistudio components for the Integrated Application guided flow. You can create and use custom Omnistudio components to capture additional applicant information.