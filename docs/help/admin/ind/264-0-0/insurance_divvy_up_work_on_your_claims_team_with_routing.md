---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3487d9a6e9484e7d8a3920a6cbce26cb97382bce045fe72c841ed155afbe5c69
title: Divvy Up Work On Your Claims Team with Routing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_divvy_up_work_on_your_claims_team_with_routing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_divvy_up_work_on_your_claims_team_with_routing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4889105d595f022aafdfa989e9286e99201f74aa7a68b1316db0297bcffae41
description: Configure Omni-Channel to route claims to the best-fit person on your team based on your team's availability and the priority of the work. Depending on your business needs, route work to queues or skills.
products:
  - Insurance
release: "264"
---
# Divvy Up Work On Your Claims Team with Routing

Configure Omni-Channel to route claims to the best-fit person on your team based on your team's availability and the priority of the work. Depending on your business needs, route work to queues or skills.

Omni-Channel supports routing for:

- Claims.
- Claim coverages.
- Claim recoveries.
- Claim recoveries.

Here are some typical queues and skills for claims routing.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)

Tip

Capture data such as claim type and jurisdiction in the First Notice of Loss workflow, and use product rules to enrich claim data with values such as Claim Complexity.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100169e79">
              <p style="margin-bottom:0;">Entity</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100169e85">
              <p style="margin-bottom:0;">Skill</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100169e91">
              <p style="margin-bottom:0;">Examples</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d100169e79 ">
              <p style="margin-bottom:0;">Claim</p>
            </td>

            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d100169e85 ">
              <p style="margin-bottom:0;">Claim Type</p>
            </td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d100169e91 ">
              <p style="margin-bottom:0;">Auto, Property</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d100169e79 ">
              <p style="margin-bottom:0;">Claim coverage</p>
            </td>

            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d100169e85 ">
              <p style="margin-bottom:0;">Coverage Spec</p>
            </td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d100169e91 ">
              <p>For Auto: Comprehensive, Collision, Uninsured Motorist, and Rental Car</p>
              <p style="margin-bottom:0;">For Health: Office Visit, Ambulance Service, Outpatient Surgery, Hospital Stay</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d100169e79 ">
              <p style="margin-bottom:0;">Claim coverage</p>
            </td>

            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d100169e85 ">
              <p style="margin-bottom:0;">Complexity</p>
            </td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d100169e91 ">
              <p style="margin-bottom:0;">Low, Medium, High</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100169e185">
              <p style="margin-bottom:0;">Entity</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100169e191">
              <p style="margin-bottom:0;">Queue</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100169e197">
              <p style="margin-bottom:0;">Examples</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d100169e185 ">
              <p style="margin-bottom:0;">Claim</p>
            </td>

            <td data-label="Queue" class="slds-cell-wrap" style="vertical-align:top;" headers="d100169e191 ">
              <p style="margin-bottom:0;">Region</p>
            </td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d100169e197 ">
              <p style="margin-bottom:0;">Asia, Europe, North America</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d100169e185 ">
              <p style="margin-bottom:0;">Claim</p>
            </td>

            <td data-label="Queue" class="slds-cell-wrap" style="vertical-align:top;" headers="d100169e191 ">
              <p style="margin-bottom:0;">Jurisdiction</p>
            </td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d100169e197 ">
              <p style="margin-bottom:0;">Jurisdiction</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Prepare your org for Omni-Channel.
    
    - Make sure users have the Service Cloud license.
    - In Setup, enable Omni-Channel. If you plan to route to skills, in Setup, select **Enable Skills-Based and Direct-to-Agent Routing**. If you plan to route to an agent's capacity based on status, in Setup, select **Enable Status-Based Capacity Model**.
2. Create service channels for claims.
    
    In service channel settings, for **Salesforce Object**, enter the type of record to route claim team members: Claim, ClaimCoverage, ClaimRecovery, or PaymentRequest.
3. Add the Omni-Channel utility to your Lightning Service console.
    
    The Omni-Channel utility appears in the utility bar in your Lightning Console app. From there, agents can change their presence status and triage their incoming work assignments.
    
    To give claims supervisors easy access to team assignments, create a Lightning App in App Manager.
    
    - For **App Options**, choose Console Navigation and Service Setup.
    - For **Utility Items**, add Omni-Channel.
    - For **Navigation Items**, choose Claim entities.
    
    For information about other Lightning app settings, see [Customize Lightning Apps with the Lightning App Builder](https://help.salesforce.com/s/articleview?id=sf.dev_apps_lightning_customize.htm&type=5).
4. Set up claim team members as agents to complete work requests.
5. If necessary, create presence configurations and assign individual agents to them. If you reassign agents to a custom presence configuration, they're excluded from the Default Presence Configuration.
6. Create queues.
    
    Set the priority for each queue and assign agents to it.
    
    In the Service Console, if you create a queue from Omni-Channel Setup, the queue is associated with the Case entity by default. To change the entity for a queue, from Setup, find **Queues**, then edit the queue.
7. Set up routing to queues to distribute the workload among a team of agents.
    1. Create a queue.
    2. Create a routing configuration for the queue.
8. Set up routing to skills to distribute work to a qualified agent with the required skills.
    1. Create a queue.
    2. Create skills.
    3. Add Skills as a related list to the Service Resource object.
    4. Create service resources that represent each claim team member and their skills.
    5. Define skills-based routing rules.
    6. Enable skills-based routing rules in the routing configuration used to route to skills.
9. Test your Omni-Channel implementation to make sure it works correctly.