---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab35f24f01466d3ea8afe3529c34517620c285a41893b072f5fcf9adaf14473c
title: Change Management and Organizational Readiness
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_change_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_change_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 760cbd87a1b2d3eb7ca66cc3cc977a2631d2ba03263b5aa7caeb1fc0990828d7
description: User adoption is one of the most important factors in a successful deployment. Revenue Cloud introduces meaningful changes to the work of sales reps, finance teams, legal teams, and operations teams. Treating change management as a planned, parallel workstream from the beginning reduces disruption at go-live and supports adoption after go-live.
products:
  - Revenue Cloud
release: "264"
---
# Change Management and Organizational Readiness

User adoption is one of the most important factors in a successful deployment. Revenue Cloud introduces meaningful changes to the work of sales reps, finance teams, legal teams, and operations teams. Treating change management as a planned, parallel workstream from the beginning reduces disruption at go-live and supports adoption after go-live.

## Impacted Stakeholders

This table describes the impact of migrating to Revenue Cloud for each stakeholder group and the relative change management priority for each.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210744e55"><strong>Stakeholder Group</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210744e59"><strong>Changes</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210744e63"><strong>Change Management Priority</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Stakeholder Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d210744e55 ">Sales representatives</td>

            <td data-label="Changes" class="slds-cell-wrap" style="vertical-align:top;" headers="d210744e59 ">New UI including the Browse Catalog screen flow for product selection,
              Transaction Line Table replacing Quote Line Editor, and Agentforce-assisted
              processes through conversational interaction</td>

            <td data-label="Change Management Priority" class="slds-cell-wrap" style="vertical-align:top;" headers="d210744e63 ">
              <p>High</p>
              <p style="margin-bottom:0;">Sales reps experience direct daily impact. Without preparation, expect a
                productivity dip at go-live.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Stakeholder Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d210744e55 ">Sales operations</td>

            <td data-label="Changes" class="slds-cell-wrap" style="vertical-align:top;" headers="d210744e59 ">New approval flows, new reporting model, and new renewal management
              process</td>

            <td data-label="Change Management Priority" class="slds-cell-wrap" style="vertical-align:top;" headers="d210744e63 ">
              <p>High</p>
              <p style="margin-bottom:0;">Process ownership changes significantly.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Stakeholder Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d210744e55 ">Finance and billing teams</td>

            <td data-label="Changes" class="slds-cell-wrap" style="vertical-align:top;" headers="d210744e59 ">New invoice and billing workflows, and new reporting based on the <span>Revenue Cloud</span> data model</td>

            <td data-label="Change Management Priority" class="slds-cell-wrap" style="vertical-align:top;" headers="d210744e63 ">
              <p>High</p>
              <p style="margin-bottom:0;">Involve finance teams early in billing policy design and go-live acceptance
                criteria.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Stakeholder Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d210744e55 ">Legal and contract teams</td>

            <td data-label="Changes" class="slds-cell-wrap" style="vertical-align:top;" headers="d210744e59 ">New Contract Lifecycle Management module, template management, and AI-assisted
              clause generation</td>

            <td data-label="Change Management Priority" class="slds-cell-wrap" style="vertical-align:top;" headers="d210744e63 ">
              <p>Medium to high</p>
              <p style="margin-bottom:0;">Adopt new tools to realize the full
                benefits.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Stakeholder Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d210744e55 ">IT and integration teams</td>

            <td data-label="Changes" class="slds-cell-wrap" style="vertical-align:top;" headers="d210744e59 ">Remapped integrations, new APIs, and new data model for automation</td>

            <td data-label="Change Management Priority" class="slds-cell-wrap" style="vertical-align:top;" headers="d210744e63 ">
              <p>High</p>
              <p style="margin-bottom:0;">Integrations require technical enablement and can’t be migrated
                automatically.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Stakeholder Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d210744e55 ">Revenue operations leaders</td>

            <td data-label="Changes" class="slds-cell-wrap" style="vertical-align:top;" headers="d210744e59 ">New data model for forecasting, unified quote-to-cash visibility, and new KPI
              definitions</td>

            <td data-label="Change Management Priority" class="slds-cell-wrap" style="vertical-align:top;" headers="d210744e63 ">
              <p>Medium</p>
              <p style="margin-bottom:0;">Changes are primarily in reporting and governance.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Change Management Principles

Follow these principles to support a smooth rollout and user adoption of Revenue Cloud.

- Secure executive sponsorship. Transformations without visible leadership support stall when friction arises.
- Communicate the reason for the [migration approach](https://help.salesforce.com/s/articleView?id=ind.rev_migration_transaction_data_approaches.htm&release=264.0.0&type=5 "Compare four ways to handle transactional data at go-live to weigh simplicity and speed against dual-system work, ongoing effort, and unified reporting."). Teams that understand the business case can accept short-term disruption more readily.
- Train on Revenue Cloud capabilities, not only the UI. Teams that understand Revenue Cloud capabilities can adopt new processes more readily rather than replicating Salesforce CPQ features. See Complete Revenue Cloud Training in [Phase 2: Decide Your Migration Strategy](https://help.salesforce.com/s/articleView?id=ind.rev_migration_phase_2.htm&release=264.0.0&type=5 "Start phase 2 after finishing the assessment work in phase 1. This phase is where the team selects a migration strategy, defines the future state, and identifies who will help deliver the project.").
- Plan for a productivity dip at go-live. Every system change causes a temporary reduction in sales velocity. Factor this productivity dip into your revenue forecast and stakeholder expectations.
- Identify and invest in champions. In every organization, some users embrace change early. Identify them, train them thoroughly, and use them as peer coaches.
- Establish a feedback loop. Create a formal mechanism for teams to raise issues after go-live . Unresolved friction is a primary driver of user workarounds and shadow systems.

## Training Approach by Company Segment

Customize your training approach to the size of your company and the complexity of your deployment.

 
| Company Segment | Training Approach |
| --- | --- |
| Small and Medium-Sized Businesses (SMBs) | Train your Salesforce admin thoroughly. Rely on self-service Salesforce training paths for end users. Use Agentforce to simplify the learning curve for the UI. |
| Mid-Market Companies | Dedicate two to three super users per business unit to act as embedded coaches. Run practical workshops by using real data. |
| Enterprise Companies | Establish a formal enablement program. Run role-based training tracks for sales, finance, legal, and IT teams. Embed training into the phased [rollout schedule](https://help.salesforce.com/s/articleView?id=ind.rev_migration_rollout_approaches.htm&release=264.0.0&type=5 "There's no single correct way to sequence a Revenue Cloud go-live. The right approach depends on your company's size, complexity, risk tolerance, and the migration strategy. Each of these four approaches represent a different way to migrate to Revenue Cloud.") so that each go-live phase includes training gates. |

#### See Also

- [Architecture Changes and Technical Considerations](https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture.htm&release=264.0.0&type=5 "The migration from Salesforce CPQ to Revenue Cloud is an architectural shift. The migration team, including architects, functional leads, and business owners, should understand the data model changes and its impact on contracts, orders, assets, and integrations. Review these system architecture changes and technical considerations to plan your migration, avoid common issues, and ensure data integrity across all components.")
- [Select Your Migration Strategy](https://help.salesforce.com/s/articleView?id=ind.rev_migration_strategies_decision.htm&release=264.0.0&type=5 "Use these pointers to identify the right strategy for your company. The goal is to select the strategy that reflects the current state and readiness for change of your company.")
- [Complete Revenue Management Training](https://help.salesforce.com/s/articleView?id=ind.rev_migration_phase_2.htm&release=264.0.0&type=5 "Start phase 2 after finishing the assessment work in phase 1. This phase is where the team selects a migration strategy, defines the future state, and identifies who will help deliver the project.")