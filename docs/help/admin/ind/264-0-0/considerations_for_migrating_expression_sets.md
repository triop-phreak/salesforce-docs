---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35b28cba51e11d0af2d51a8dbe6467eb499ab854b6bc6cecb7cfacb1c06fbf0e
title: Considerations for Migrating Expression Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/considerations_for_migrating_expression_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.considerations_for_migrating_expression_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89a7c29eb36466e9d9ab021b65aab9b0b0caf002eada427240d044a0992f636f
description: Generally, expression sets are migrated to production orgs after they’re tested in the development and staging sandbox orgs, and verified to work as expected. Expression sets can contain references to dependent elements such as decision matrices, decision tables, subexpressions, context definitions, field and object aliases, and explainability message templates.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Considerations for Migrating Expression Sets

Generally, expression sets are migrated to production orgs after they’re tested in the development and staging sandbox orgs, and verified to work as expected. Expression sets can contain references to dependent elements such as decision matrices, decision tables, subexpressions, context definitions, field and object aliases, and explainability message templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

Here are some considerations to keep in mind when you plan the migration of expression set and expression set versions by using Salesforce CLI (SF CLI), Workbench, Change Sets, or any other migration tool.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note Although SF CLI supports migrating complete expression sets and decision matrices, it doesn’t support migrating individual versions. To deploy a single expression set version, first retrieve it via a package.xml manifest file, and then deploy it using another tool apart from SF CLI. See [Sample package.xml Manifest Files](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/manifest_samples.htm).

## Scenario 1: Migrate a new expression set

If the target org doesn’t contain the expression set that you want to migrate, deploy the expression set along with its versions from the source org to the target org. If you specified ranks on the expression set versions in the source org, they operate at the same ranks after the migration. If the expression set contains dependencies, follow the recommendations in [Scenario 3: Migrate expression set versions with dependencies](https://help.salesforce.com/s/articleView?id=ind.considerations_for_migrating_expression_sets.htm&release=264.0.0&type=5).

## Scenario 2: Migrate updates to an expression set

To update an expression set that exists in the target org, migrate a new expression set version with the updates; don’t update the existing active versions.

You can create an expression set version in the source org with the updates. Specify a rank and activate the new version in the source org. Then, migrate the new version or the entire expression set to the target org. The migrated expression set version is invoked in the target org as per the specified rank. Migration fails if the target org already contains an expression set version with the specified rank.

If the expression set contains dependencies, follow the recommendations in [Scenario 3: Migrate expression set versions with dependencies](https://help.salesforce.com/s/articleView?id=ind.considerations_for_migrating_expression_sets.htm&release=264.0.0&type=5).

Consider these points when you migrate an expression set or an expression set version.

- The migration result depends on whether the expression set and its versions exist in the target org, and on the status of such versions.
- Expression set versions are migrated to the target org in the same state as in their source org.
- Expression set versions in the target org aren’t deleted irrespective of their state. Manually delete expression set versions that you don’t require in the target org.
- When you migrate an expression set version that isn’t in the target org, it’s deployed from the source org to the target org.
- When you migrate an expression set version that’s inactive in the target org, it’s replaced by the version in the source org. The migrated expression set version from the source org overwrites the inactive expression set version in the target org.
- When you migrate a modified expression set version that’s active in the target org, it fails and the version in the source org doesn’t overwrite the active version in the target org.
- If both the source and target orgs have a version with the same developer name, regardless of its active status, make sure that the version number in the target org remains unchanged and matches the version number in the source org.

Let’s review these considerations with an example of an expression set named FeeCalculator used by an educational institution. FeeCalculator version, v1 is used to calculate the fees of a student based on the selected course, entrance examination rank, and application category in the target org. Now, the institution wants to include discounts based on the calculated fees. Accordingly, the rule designer creates another expression set version, v2 in the source org to incorporate the new criteria, and tests the version with sample data. The rule designer either migrates the entire expression set or only version v2 to the target org. The migration behavior depends on the status of the FeeCalculator version in the target org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28781e149">Target Org Before Migration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28781e152">Source Org Before Migration</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d28781e155">Migration status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28781e158">Target Org After Migration</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Target Org Before Migration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28781e149 ">Active v1</td>

            <td data-label="Source Org Before Migration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28781e152 "><a name="considerations_for_migrating_expression_sets__ul_p3v_5cq_bdc"><!-- --></a>
              <ul id="considerations_for_migrating_expression_sets__ul_p3v_5cq_bdc">
                <li>Active v1 (Same as in target org)</li>

                <li>Inactive v2</li>

              </ul>
            </td>

            <td data-label="Migration status" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d28781e155 ">
              <p>Successful </p><a name="considerations_for_migrating_expression_sets__ul_q3v_5cq_bdc"><!-- --></a>
              <ul id="considerations_for_migrating_expression_sets__ul_q3v_5cq_bdc">
                <li>v1 in the target org is retained.</li>

                <li>v2 gets deployed from the source org to the target org.</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28781e158 "><a name="considerations_for_migrating_expression_sets__ul_r3v_5cq_bdc"><!-- --></a>
              <ul id="considerations_for_migrating_expression_sets__ul_r3v_5cq_bdc">
                <li>Active v1</li>

                <li>Inactive v2</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Target Org Before Migration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28781e149 ">Active v1</td>

            <td data-label="Source Org Before Migration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28781e152 "><a name="considerations_for_migrating_expression_sets__ul_s3v_5cq_bdc"><!-- --></a>
              <ul id="considerations_for_migrating_expression_sets__ul_s3v_5cq_bdc">
                <li>Active v1 (Same as in target org)</li>

                <li>Active v2</li>

              </ul>
            </td>

            <td data-label="Migration status" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d28781e155 ">
              <p>Successful</p><a name="considerations_for_migrating_expression_sets__ul_t3v_5cq_bdc"><!-- --></a>
              <ul id="considerations_for_migrating_expression_sets__ul_t3v_5cq_bdc">
                <li>v1 in the target org is retained.</li>

                <li>v2 gets deployed from the source org to the target org.</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28781e158 "><a name="considerations_for_migrating_expression_sets__ul_u3v_5cq_bdc"><!-- --></a>
              <ul id="considerations_for_migrating_expression_sets__ul_u3v_5cq_bdc">
                <li>Active v1</li>

                <li>Active v2</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Target Org Before Migration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28781e149 "><a name="considerations_for_migrating_expression_sets__ul_v3v_5cq_bdc"><!-- --></a>
              <ul id="considerations_for_migrating_expression_sets__ul_v3v_5cq_bdc">
                <li>Active v1</li>

                <li>Inactive v2</li>

              </ul>
            </td>

            <td data-label="Source Org Before Migration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28781e152 "><a name="considerations_for_migrating_expression_sets__ul_w3v_5cq_bdc"><!-- --></a>
              <ul id="considerations_for_migrating_expression_sets__ul_w3v_5cq_bdc">
                <li>Active v1 (Same as in target org)</li>

                <li>Active v2</li>

              </ul>
            </td>

            <td data-label="Migration status" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d28781e155 ">
              <p>Successful</p><a name="considerations_for_migrating_expression_sets__ul_x3v_5cq_bdc"><!-- --></a>
              <ul id="considerations_for_migrating_expression_sets__ul_x3v_5cq_bdc">
                <li>v1 in the target org is retained.</li>

                <li>v2 from the source org overwrites the inactive v2 in the target org.</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28781e158 "><a name="considerations_for_migrating_expression_sets__ul_y3v_5cq_bdc"><!-- --></a>
              <ul id="considerations_for_migrating_expression_sets__ul_y3v_5cq_bdc">
                <li>Active v1</li>

                <li>Active v2</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Target Org Before Migration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28781e149 ">Active v2</td>

            <td data-label="Source Org Before Migration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28781e152 ">Active v2 (Different from v2 in target org)</td>

            <td data-label="Migration status" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d28781e155 ">
              <p>Failure</p><a name="considerations_for_migrating_expression_sets__ul_wgx_vbq_bdc"><!-- --></a>
              <ul id="considerations_for_migrating_expression_sets__ul_wgx_vbq_bdc">
                <li>v2 from the source org doesn't overwrite the active v2 in the target org. v2
                  in the target org is retained.</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28781e158 ">Active v2 (As was in the target org before migration)</td>

          </tr>
          <tr class="">
            <td data-label="Target Org Before Migration" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d28781e149 ">Active v1</td>

            <td data-label="Source Org Before Migration" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d28781e152 "><a name="considerations_for_migrating_expression_sets__ul_z3v_5cq_bdc"><!-- --></a>
              <ul id="considerations_for_migrating_expression_sets__ul_z3v_5cq_bdc">
                <li>Active v1 (Different from v1 in the target org)</li>

                <li>Active v2</li>

              </ul>
            </td>

            <td data-label="Migration status" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d28781e155 ">
              <p>Failure</p><a name="considerations_for_migrating_expression_sets__ul_ajv_5cq_bdc"><!-- --></a>
              <ul id="considerations_for_migrating_expression_sets__ul_ajv_5cq_bdc">
                <li>v1 in the target org is retained.</li>

                <li>v2 isn't deployed from the source org to the target org.</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28781e158 ">Active v1 (As was in the target org before migration)</td>

          </tr>
          <tr class="">
            <td data-label="Migration status" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d28781e155 ">
              <p>Recommended approach: Deactivate v1 in the target org
                and migrate v1 and v2.</p><a name="considerations_for_migrating_expression_sets__ul_edj_ktp_mdc"><!-- --></a>
              <ul id="considerations_for_migrating_expression_sets__ul_edj_ktp_mdc">
                <li>v1 is migrated from the source org to the target org.</li>

                <li>v2 in the target org is retained.</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28781e158 "><a name="considerations_for_migrating_expression_sets__ul_p3z_zwp_mdc"><!-- --></a>
              <ul id="considerations_for_migrating_expression_sets__ul_p3z_zwp_mdc">
                <li>Active v1 (As was in the source org)</li>

                <li>Active v2</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note When input or output variables of an expression set change, it results in a contract-breaking change. To migrate this expression set, clone the expression set heirarchy as needed, apply the necessary updates, and deploy the expression set to the target org. Finally, update the invocation to reference the new expression set.

## Scenario 3: Migrate expression set version with dependencies

Expression set versions can reference dependent elements such as decision matrices, decision tables, subexpressions, context definitions, field and object aliases, and explainability message templates. In such cases, migrate the dependent elements independently before you migrate the expression set version itself. You can deploy an expression set along with its immediate dependencies simultaneously. If those dependencies contain further nested dependencies, migrate the lowest-level dependencies before you deploy the parent expression set. For more recommendations and examples of expression set versions with dependencies and contarct-breaking changes, see [How to Migrate Expression Sets with Dependencies](https://help.salesforce.com/s/articleView?id=ind.how_to_migrate_expression_sets_with_dep.htm&release=264.0.0&type=5 "Expression set versions can reference elements such as decision matrices, decision tables, subexpressions, context definitions, field and object aliases, and explainability message templates. Migrate the dependent elements independently before you migrate the expression set version.").

- **[Expression Set Migration By Using Salesforce CLI](https://help.salesforce.com/s/articleView?id=ind.migrate_expression_with_sfcli.htm&release=264.0.0&type=5)**  
    Use Salesforce CLI (SF CLI) to migrate the Business Rules Engine components - such as expression sets, decision matrices, decision tables, and their dependencies - from one org to another.
- **[Migration of Expression Sets with Dependencies](https://help.salesforce.com/s/articleView?id=ind.how_to_migrate_expression_sets_with_dep.htm&release=264.0.0&type=5)**  
    Expression set versions can reference elements such as decision matrices, decision tables, subexpressions, context definitions, field and object aliases, and explainability message templates. Migrate the dependent elements independently before you migrate the expression set version.