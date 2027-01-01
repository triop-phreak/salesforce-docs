---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afac10237a3bf7a4380d6ebc7315070a93eeb0efdf6ea29ab123fa5ed79e9fa6
title: Cutover Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_cutover_planning.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_cutover_planning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d1155ba20a8649672e2d78db27bb55b22f385ef4e7dbb945c103b4d9017929e
description: Before you commit to a go-live window, decide and document handling for each of these cutover elements. They apply no matter which rollout approach you use.
products:
  - Revenue Cloud
release: "264"
---
# Cutover Planning

Before you commit to a go-live window, decide and document handling for each of these cutover elements. They apply no matter which rollout approach you use.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64761e36">Cutover Element</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64761e39">Planning Considerations</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Cutover Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d64761e36 ">Go-Live Window</td>

          <td data-label="Planning Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d64761e39 ">Determine the duration of the maintenance window, who is on-call, the sign-off
            authority for go-live, the escalation path for issues, and the communication to
            impacted users before, during, and immediately after the go-live window.</td>

        </tr>
        <tr class="">
          <td data-label="Cutover Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d64761e36 ">Rollback Criteria</td>

          <td data-label="Planning Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d64761e39 ">Define the conditions that initiate a rollback, who has the authority to call it,
            the expected rollback duration, and whether it's feasible within the
            maintenance.</td>

        </tr>
        <tr class="">
          <td data-label="Cutover Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d64761e36 ">In-Flight Quotes</td>

          <td data-label="Planning Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d64761e39 ">
            <p>Decide what happens to quotes that the sales team is still working when you
              cut over. Active quotes carry validity periods, pricing snapshots, and configured
              lines. Migrating them mid-cycle often creates discrepancies that are difficult to
              reconcile.</p>
            <p style="margin-bottom:0;">A practical approach is to migrate only long-running strategic
              deals, which are typically those deals with custom commercial terms or extended
              validity periods. For everything else, ask sales reps to recreate the quotes in
              Revenue Cloud after go-live. This approach is simpler to implement, easier to
              validate, and avoids the risk of a configuration mismatch.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cutover Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d64761e36 ">Data Validation Gate</td>

          <td data-label="Planning Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d64761e39 ">
            <p>Before go-live, create a small set of quotes to cover a range of
              representative scenarios and then validate against these quotes post-migration to
              confirm that the new changes have been applied correctly.</p>
            <ul>
              <li>For the initial go-live, this curated quote pack contains legacy quotes.</li>

              <li>For subsequent deployments, they represent in-flight quotes, allowing the
                release team to verify that changes were pushed correctly and that the test quotes
                behave as expected.</li>

              <li>In production, maintain a dedicated test account specifically to create and
                manage this curated quote pack ahead of each release.</li>

            </ul>
            <p style="margin-bottom:0;">List the reconciliation checks that must pass before you declare a go-live
              successful. Typical checks include record counts, pricing validation against the
              curated quote pack, integration smoke tests, and any other gates that your program
              requires.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cutover Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d64761e36 ">Order Processing Freeze</td>

          <td data-label="Planning Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d64761e39 ">
            <p>Decide whether to pause or restrict new or in-flight orders for a period
              before go-live to make sure that work isn't stranded. If you implement a freeze,
              communicate its timing to the sales team and notify customers of any delays without
              necessarily disclosing the migration itself.</p>
            <p style="margin-bottom:0;">For in-flight orders, define the
              criteria for data freeze such as a certain date, align with stakeholders on those
              criteria, and determine the plan for handling in-flight orders after
              go-live.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cutover Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d64761e36 ">Hypercare Period</td>

          <td data-label="Planning Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d64761e39 ">Define the duration of heightened support immediately after go-live, which roles
            stay available, and the escalation path for issues that can't wait for normal
            support.</td>

        </tr>
        <tr class="">
          <td data-label="Cutover Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d64761e36 ">Communication Plan</td>

          <td data-label="Planning Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d64761e39 ">Assign who sends each message and to which audience. Sales reps, finance,
            operations, and IT usually need different levels of detail at different points before,
            during, and after cutover.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Rollout Approaches](https://help.salesforce.com/s/articleView?id=ind.rev_migration_rollout_approaches.htm&release=264.0.0&type=5 "There's no single correct way to sequence a Revenue Cloud go-live. The right approach depends on your company's size, complexity, risk tolerance, and the migration strategy. Each of these four approaches represent a different way to migrate to Revenue Cloud.")