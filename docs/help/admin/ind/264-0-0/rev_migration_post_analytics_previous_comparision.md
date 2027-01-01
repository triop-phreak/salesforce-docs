---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc6828b591e36a9a2108e6c4dbe22578b9962e9405bee3fd85d06d88d95c7aca
title: Compare Prior Periods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_post_analytics_previous_comparision.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_post_analytics_previous_comparision.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdff3044902bd201b31c4d04d08726286a2aa838b21c3fbb412f99c26e7c4dfd
description: Prior-period revenue comparisons are a key reporting requirement. During and after migration, reporting on these comparisons depends on your data migration approach.
products:
  - Revenue Cloud
release: "264"
---
# Compare Prior Periods

Prior-period revenue comparisons are a key reporting requirement. During and after migration, reporting on these comparisons depends on your data migration approach.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d240788e34">Migration Status</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d240788e37">Recommendation</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Migration Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d240788e34 "><a href="https://help.salesforce.com/s/articleView?id=ind.rev_migration_transaction_data_approaches.htm&amp;release=264.0.0&amp;type=5" title="Compare four ways to handle transactional data at go-live to weigh simplicity and speed against dual-system work, ongoing effort, and unified reporting.">Full
              data migration</a> completed</td>

          <td data-label="Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d240788e37 ">All data is in Revenue Cloud. Recreate standard reports on Revenue Cloud objects with historical data available.</td>

        </tr>
        <tr class="">
          <td data-label="Migration Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d240788e34 "><a href="https://help.salesforce.com/s/articleView?id=ind.rev_migration_transaction_data_approaches.htm&amp;release=264.0.0&amp;type=5" title="Compare four ways to handle transactional data at go-live to weigh simplicity and speed against dual-system work, ongoing effort, and unified reporting.">Partial or phased data migration</a></td>

          <td data-label="Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d240788e37 ">
            <p>Keep CPQ as the system of record for historical reporting. Build a data extract
              or Data 360 layer to unify current-period (Revenue Cloud) and prior-period (CPQ)
              data for executive dashboards. </p>
            <p style="margin-bottom:0;">There will be a period during which <a href="https://help.salesforce.com/s/articleView?id=ind.rev_migration_operational_considerations_overlap_period.htm&amp;release=264.0.0&amp;type=5" title="Regardless of whether you choose to use the same org or a new org, there will be a period during which CPQ and Revenue Cloud are both in active use. This is expected, but it requires deliberate planning.">CPQ contains historical records and Revenue Cloud contains current
                records</a>. Reporting across both systems during this period requires careful
              planning.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Migration Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d240788e34 "><a href="https://help.salesforce.com/s/articleView?id=ind.rev_migration_transaction_data_approaches.htm&amp;release=264.0.0&amp;type=5" title="Compare four ways to handle transactional data at go-live to weigh simplicity and speed against dual-system work, ongoing effort, and unified reporting.">No
              data migration</a> (<a href="https://help.salesforce.com/s/articleView?id=ind.rev_migration_rollout_approaches.htm&amp;release=264.0.0&amp;type=5" title="There's no single correct way to sequence a Revenue Cloud go-live. The right approach depends on your company's size, complexity, risk tolerance, and the migration strategy. Each of these four approaches represent a different way to migrate to Revenue Cloud.">Bridge rollout approach</a>)</td>

          <td data-label="Recommendation" class="slds-cell-wrap" style="vertical-align:top;" headers="d240788e37 ">CPQ remains the system of record for all historical business. Revenue Cloud handles new business from go-live. Use Data 360 or Tableau as the reporting layer to unify both systems.</td>

        </tr>
      </tbody>
    </table>