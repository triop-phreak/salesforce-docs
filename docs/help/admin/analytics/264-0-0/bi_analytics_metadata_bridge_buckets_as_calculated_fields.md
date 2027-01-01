---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc4192e3fade8c22931cc0c70dd3e3c4a101a0160bfad7419eb40cc77ba19ea0
title: CRM Analytics Recipe Buckets as Calculated Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_analytics_metadata_bridge_buckets_as_calculated_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_buckets_as_calculated_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1187bfe680c117577ae6dfb6b057fc6c8afa314012028ad4a2d8a3574b790d6e
description: When you generate a semantic model, the CRM Analytics Metadata Bridge converts recipe bucket transformations into calculated fields. Discover supported bucket types and how the system handles ranges, dates, and null values.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# CRM Analytics Recipe Buckets as Calculated Fields

When you generate a semantic model, the CRM Analytics Metadata Bridge converts recipe bucket transformations into calculated fields. Discover supported bucket types and how the system handles ranges, dates, and null values.

Each bucket transformation becomes a CASE expression and goes through the same formula translation as recipe formulas. It appears in the calculated field results with formula-based fields.

Review the results. Translation is a best effort and the bridge has no forced review step, so check the calculated field results after generation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Dataflows have no bucket transformations. Dataflow buckets written as CASE statements in `computeExpression` are translated as formulas.

Recipes have different field types in buckets, and the bridge supports different things for each.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84414e49">Source Field Types</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84414e52">What's Supported</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Source Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d84414e49 ">Text</td>

          <td data-label="What's Supported" class="slds-cell-wrap" style="vertical-align:top;" headers="d84414e52 ">
            <p>Grouping values into a named bucket.</p>
            <p>Conditions per bucket, combined with custom logic such as <code>1 AND (2 OR
              3)</code>. </p>
            <p>Operators include: </p>
            <ul>
              <li><code>equals</code> (one or more values)</li>

              <li><code>not</code></li>

              <li><code>less than</code> / <code>greater than</code> (alphabetical)</li>

              <li><code>between</code> (inclusive)</li>

              <li><code>starts with</code></li>

              <li><code>ends with</code></li>

              <li><code>contains</code></li>

              <li><code>does not contain</code></li>

              <li><code>is null</code></li>

              <li><code>is not null</code></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Source Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d84414e49 ">Numeric</td>

          <td data-label="What's Supported" class="slds-cell-wrap" style="vertical-align:top;" headers="d84414e52 ">Grouping values by ranges.</td>

        </tr>
        <tr class="">
          <td data-label="Source Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d84414e49 ">Date</td>

          <td data-label="What's Supported" class="slds-cell-wrap" style="vertical-align:top;" headers="d84414e52 ">Grouping values by absolute ranges, and relative ranges, such as <code>last 7
                days</code> or <code>current quarter</code>.</td>

        </tr>
      </tbody>
    </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example A recipe on Opportunity buckets StageName into `Pipeline_Phase`:

 
| Bucket | Values |
| --- | --- |
| Early | Prospecting, Qualification |
| Late | Negotiation, Proposal |
| Closed | Closed Won, Closed Lost |
| Default label | Other |

The semantic model gets a calculated field `Pipeline_Phase` that's equivalent to:

```
CASE
          WHEN StageName IS NULL THEN 'Other'
          WHEN StageName IN ('Prospecting', 'Qualification') THEN 'Early'
          WHEN StageName IN ('Negotiation', 'Proposal') THEN 'Late'
          WHEN StageName IN ('Closed Lost', 'Closed Won') THEN 'Closed'
          ELSE 'Other'
          END
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example

A Numeric example, with Amount bucketed into Small (under 10,000), Medium (10,000–100,000 ), Large (100,000 and up):

```
CASE
        WHEN Amount IS NULL THEN NULL
        WHEN Amount < 10000 THEN 'Small'
        WHEN Amount >= 10000 AND Amount < 100000 THEN 'Medium'
        WHEN Amount >= 100000 THEN 'Large'
        ELSE NULL
        END
```

## How Buckets Are Translated

Matching:

- Order matters. The bridge checks buckets in recipe order, and the first match wins, the same as in the recipe.
- Text matching is case-sensitive. "Open" and "open" are different values. Text `less than`, `greater than`, and `between` conditions compare alphabetically, not numerically.

Numeric ranges:

- Numeric ranges include the start value and exclude the end value. A bucket of 10,000–100,000 matches 10,000 but not 100,000.
- Absolute date ranges include both the start and end dates.

Null and unmatched values:

- Before any bucket translation, the bridge checks null values. If a recipe’s null label is set, a null gets that value. If not, it falls back to the original value when the recipe keeps unbucketed values, then to the default label, and finally to blank. So, an `is null` condition inside a condition bucket never matches. The null handling catches those rows first.
- A value that matches no bucket keeps its original value if the recipe keeps unbucketed values. Otherwise, it gets the default label, often Other, and if there's no default label it's blank.

## When a Bucket Can't Be Translated

The bridge never creates a partial bucket field. Unsupported buckets appear in the calculated field results with a Failure status and the message This formula isn't supported and can't be migrated. For a failed bucket, that entry shows the source field name, not the bucket definition.

The recipe formula translates any bucket defined within it. If the formula fails, the bucket fails too, with a "parent failed" reason.

Field resolution rules still apply. A bucket on a field that was renamed or joined in earlier in the recipe may fail with "missing references" because the field doesn't trace back to a source object.

For condition buckets, if the bridge can’t translate any single bucket, it skips the entire transformation.

For value and range buckets, if the bridge can’t translate an output field, it only skips the affected field. All other fields in the transformation still translate.

Smart bucketing isn't reproduced. If the recipe used automatic suggestions, such as grouping by similar spelling, the bridge translates only the buckets as saved, as exact matches. This can match fewer rows than the recipe, but it never assigns a row to the wrong bucket.

## Limitations and Unsupported Patterns

- Condition buckets on numeric, date, or multi-value fields, and array operators, such as array contains and array does not contain.
- Fiscal relative date ranges.
- Multi-value or boolean source fields.
- Ranges open at both ends, or buckets with no values.

#### See Also

- [_Salesforce Help_: Bucket Transformations: Categorize Column Values](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_transformations_bucket.htm&language=en_US)
- [_Salesforce Help_: Bucket a Measure Field in a Recipe](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_bucket.htm&language=en_US)