---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1363798632015aa07dc32dd2dba141fdb63f0bf1817421d084e81f6d065e195f
title: Migration of Expression Sets with Dependencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/how_to_migrate_expression_sets_with_dep.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.how_to_migrate_expression_sets_with_dep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ce2195cdd17fbae858a03c7b41a86bfec2c69ff2bfc34aacaa28e05bd5fb9ec
description: Expression set versions can reference elements such as decision matrices, decision tables, subexpressions, context definitions, field and object aliases, and explainability message templates. Migrate the dependent elements independently before you migrate the expression set version.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Migration of Expression Sets with Dependencies

Expression set versions can reference elements such as decision matrices, decision tables, subexpressions, context definitions, field and object aliases, and explainability message templates. Migrate the dependent elements independently before you migrate the expression set version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

This image depicts the dependencies among components typically used in expression sets. To migrate these components, start from the independent components in Level 1 of the Deployment Order and move up along the order.

![Dependency chart for migration of BRE components](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/exp_set_migration_dep.png)

Consider these recommendations.

- You can deploy an expression set along with its immediate dependencies simultaneously. If those dependencies contain further nested dependencies, then migrate the lowest-level dependencies before you deploy the parent expression set.
- Migrate the lookup tables before you migrate the expression set and subexpression versions.
- If the expression set version contains a context definition, then migrate the context mapping, and context definition independently. Activate the definition, and then migrate the expression set.
- If the expression set version uses field aliases for the fields on custom objects or the custom fields on standard objects, then make sure that you migrate the dependencies before you migrate the expression set version.
- If the expression set contains a decision table that uses the fields on a custom object or the custom fields on a standard object, then make sure that you migrate the dependencies before you migrate the decision table, and then migrate the expression set that contains the decision table.

- Deactivate lookup tables, and then migrate them. The migration of a lookup table deploys the metadata of the lookup table and not the data. Import data into the lookup tables after the migration is complete and then activate the lookup tables.
    - After you migrate a decision matrix without row data, open the decision matrix version in the target org, and then upload the row data by using the Upload CSV File option.
    - After you migrate a decision table without row data, refresh the decision table with the latest data in the object that it refers to.

Here are a few dependency scenarios in expression sets and the recommended migration steps.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:15.491183879093198%">
          <col style="width:40.6801007556675%">
          <col style="width:16.120906801007557%">
          <col style="width:12.594458438287154%">
          <col style="width:15.113350125944583%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15892e123">Use case</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15892e126">Components</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15892e129">Scenario</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d15892e132">Migration Steps</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Use case" class="slds-cell-wrap" style="vertical-align:top;" headers="d15892e123 ">Expression set with two levels</td>

            <td data-label="Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d15892e126 "><a name="how_to_migrate_expression_sets_with_dep__ul_idk_fyb_32c"><!-- --></a>
              <ul id="how_to_migrate_expression_sets_with_dep__ul_idk_fyb_32c">
                <li dir="ltr">Parent expression set - PES<a name="how_to_migrate_expression_sets_with_dep__ul_inn_r1c_32c"><!-- --></a>
                  <ul id="how_to_migrate_expression_sets_with_dep__ul_inn_r1c_32c">
                    <li>Expression set - ES</li>

                  </ul>
                </li>

              </ul>
            </td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d15892e129 ">PES calls ES.</td>

            <td data-label="Migration Steps" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d15892e132 ">Deploy PES and ES together.</td>

          </tr>
          <tr class="">
            <td data-label="Use case" class="slds-cell-wrap" style="vertical-align:top;" headers="d15892e123 ">Expression set with more than two levels</td>

            <td data-label="Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d15892e126 "><a name="how_to_migrate_expression_sets_with_dep__ul_nbq_44r_32c"><!-- --></a>
              <ul id="how_to_migrate_expression_sets_with_dep__ul_nbq_44r_32c">
                <li dir="ltr">Parent expression set - PES<a name="how_to_migrate_expression_sets_with_dep__ul_obq_44r_32c"><!-- --></a>
                  <ul id="how_to_migrate_expression_sets_with_dep__ul_obq_44r_32c">
                    <li>Expression set - ES<a name="how_to_migrate_expression_sets_with_dep__ul_pbq_44r_32c"><!-- --></a>
                      <ul id="how_to_migrate_expression_sets_with_dep__ul_pbq_44r_32c">
                        <li>Child expression set - CES </li>

                      </ul>
                    </li>

                  </ul>
                </li>

              </ul>
            </td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d15892e129 "><a name="how_to_migrate_expression_sets_with_dep__ul_qbq_44r_32c"><!-- --></a>
              <ul id="how_to_migrate_expression_sets_with_dep__ul_qbq_44r_32c">
                <li>PES calls ES.</li>

                <li>ES calls CES.</li>

              </ul>
            </td>

            <td data-label="Migration Steps" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d15892e132 "><a name="how_to_migrate_expression_sets_with_dep__ul_rbq_44r_32c"><!-- --></a>
              <ul id="how_to_migrate_expression_sets_with_dep__ul_rbq_44r_32c">
                <li>Deploy CES.</li>

                <li>Deploy ES and PES together.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use case" class="slds-cell-wrap" style="vertical-align:top;" headers="d15892e123 ">Multi-level expression set with decision table</td>

            <td data-label="Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d15892e126 "><a name="how_to_migrate_expression_sets_with_dep__ul_f2l_yfc_32c"><!-- --></a>
              <ul id="how_to_migrate_expression_sets_with_dep__ul_f2l_yfc_32c">
                <li dir="ltr">Parent expression set - PES<a name="how_to_migrate_expression_sets_with_dep__ul_g2l_yfc_32c"><!-- --></a>
                  <ul id="how_to_migrate_expression_sets_with_dep__ul_g2l_yfc_32c">
                    <li>Expression set - ES<a name="how_to_migrate_expression_sets_with_dep__ul_h2l_yfc_32c"><!-- --></a>
                      <ul id="how_to_migrate_expression_sets_with_dep__ul_h2l_yfc_32c">
                        <li>Child expression set - CES <a name="how_to_migrate_expression_sets_with_dep__ul_vpm_fgc_32c"><!-- --></a>
                          <ul id="how_to_migrate_expression_sets_with_dep__ul_vpm_fgc_32c">
                            <li>Decision table - DT<a name="how_to_migrate_expression_sets_with_dep__ul_spc_hgc_32c"><!-- --></a>
                              <ul id="how_to_migrate_expression_sets_with_dep__ul_spc_hgc_32c">
                                <li>Custom Object - CO</li>

                              </ul>
                            </li>

                          </ul>
                        </li>

                      </ul>
                    </li>

                  </ul>
                </li>

              </ul>
            </td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d15892e129 ">
              <ul>
                <li>PES calls ES.</li>

                <li>ES calls CES.</li>

                <li>CES imports DT. </li>

                <li>DT is based on CO.</li>

              </ul>
            </td>

            <td data-label="Migration Steps" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d15892e132 "><a name="how_to_migrate_expression_sets_with_dep__ul_izj_kgc_32c"><!-- --></a>
              <ul id="how_to_migrate_expression_sets_with_dep__ul_izj_kgc_32c">
                <li dir="ltr">Deploy and populate CO.</li>

                <li dir="ltr">Deploy and activate DT.</li>

                <li dir="ltr">Deploy CES.</li>

                <li dir="ltr">Deploy ES and PES together.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use case" class="slds-cell-wrap" style="vertical-align:top;" headers="d15892e123 ">Multi-level expression set with context definition</td>

            <td data-label="Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d15892e126 "><a name="how_to_migrate_expression_sets_with_dep__ul_mnd_lgc_32c"><!-- --></a>
              <ul id="how_to_migrate_expression_sets_with_dep__ul_mnd_lgc_32c">
                <li dir="ltr">Parent expression set - PES<a name="how_to_migrate_expression_sets_with_dep__ul_nnd_lgc_32c"><!-- --></a>
                  <ul id="how_to_migrate_expression_sets_with_dep__ul_nnd_lgc_32c">
                    <li>Expression set - ES<a name="how_to_migrate_expression_sets_with_dep__ul_ond_lgc_32c"><!-- --></a>
                      <ul id="how_to_migrate_expression_sets_with_dep__ul_ond_lgc_32c">
                        <li>Child expression set - CES <a name="how_to_migrate_expression_sets_with_dep__ul_pnd_lgc_32c"><!-- --></a>
                          <ul id="how_to_migrate_expression_sets_with_dep__ul_pnd_lgc_32c">
                            <li>Context Definition - CD<a name="how_to_migrate_expression_sets_with_dep__ul_qnd_lgc_32c"><!-- --></a>
                              <ul id="how_to_migrate_expression_sets_with_dep__ul_qnd_lgc_32c">
                                <li>Context Mapping - CM</li>

                              </ul>
                            </li>

                          </ul>
                        </li>

                      </ul>
                    </li>

                  </ul>
                </li>

              </ul>
            </td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d15892e129 ">
              <ul>
                <li>PES calls ES.</li>

                <li>ES calls CES.</li>

                <li>CES uses CD.</li>

                <li>CD is based on CM.</li>

              </ul>
            </td>

            <td data-label="Migration Steps" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d15892e132 "><a name="how_to_migrate_expression_sets_with_dep__ul_hbb_pgc_32c"><!-- --></a>
              <ul id="how_to_migrate_expression_sets_with_dep__ul_hbb_pgc_32c">
                <li dir="ltr">Deploy CD and CM, activate CD.</li>

                <li dir="ltr">Deploy CES.</li>

                <li dir="ltr">Deploy ES and PES together.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

When the input or output variables in a new expression set version are changed or deleted, it constitutes a contract-breaking change. You can't migrate an expression set version with a contract-breaking change directly. However, you can save it as a new expression set, and migrate the new expression set. These examples illustrate this concept.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:22.58064516129032%">
          <col style="width:25.290322580645157%">
          <col style="width:26.322580645161292%">
          <col style="width:12.903225806451612%">
          <col style="width:12.903225806451612%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15892e377">Use case</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15892e380">Components</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15892e383">Changes to components</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d15892e386">Migration Steps</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Use case" class="slds-cell-wrap" style="vertical-align:top;" headers="d15892e377 ">Expression set version without contract-breaking change</td>

            <td data-label="Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d15892e380 "><a name="how_to_migrate_expression_sets_with_dep__ul_n2b_s2d_32c"><!-- --></a>
              <ul id="how_to_migrate_expression_sets_with_dep__ul_n2b_s2d_32c">
                <li dir="ltr">Parent expression set - PES<a name="how_to_migrate_expression_sets_with_dep__ul_o2b_s2d_32c"><!-- --></a>
                  <ul id="how_to_migrate_expression_sets_with_dep__ul_o2b_s2d_32c">
                    <li>Expression set - ES1 with version EV1</li>

                  </ul>
                </li>

              </ul>
              <p dir="ltr">EV1 variables:</p><a name="how_to_migrate_expression_sets_with_dep__ul_nsq_jfd_32c"><!-- --></a>
              <ul id="how_to_migrate_expression_sets_with_dep__ul_nsq_jfd_32c">
                <li dir="ltr">Input - IV1, IV2</li>

                <li dir="ltr">Output - OV1, OV2</li>

              </ul>
              <p>PES calls EV1 in the source org. </p>
              <p style="margin-bottom:0;">Migrate PES and ES1 with EV1 to the
                target org.</p>
            </td>

            <td data-label="Changes to components" class="slds-cell-wrap" style="vertical-align:top;" headers="d15892e383 ">
              <p dir="ltr">In the source org, create EV2 in ES1 with the required changes.</p>
              <p dir="ltr">EV2 has the same variables as EV1.</p><a name="how_to_migrate_expression_sets_with_dep__ul_qbx_vfd_32c"><!-- --></a>
              <ul id="how_to_migrate_expression_sets_with_dep__ul_qbx_vfd_32c">
                <li dir="ltr">
                  <p dir="ltr">Input - IV1, IV2</p>
                </li>

                <li dir="ltr">
                  <p dir="ltr">Output - OV1, OV2</p>
                </li>

              </ul>
            </td>

            <td data-label="Migration Steps" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d15892e386 ">
              <p dir="ltr">Activate, rank, and deploy EV2 to target org.</p>
              <p style="margin-bottom:0;" dir="ltr">PES calls EV2 of ES1.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use case" class="slds-cell-wrap" style="vertical-align:top;" headers="d15892e377 ">Expression set version with contract-breaking change</td>

            <td data-label="Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d15892e380 "><a name="how_to_migrate_expression_sets_with_dep__ul_tg1_hgd_32c"><!-- --></a>
              <ul id="how_to_migrate_expression_sets_with_dep__ul_tg1_hgd_32c">
                <li dir="ltr">Parent expression set - PES<a name="how_to_migrate_expression_sets_with_dep__ul_ug1_hgd_32c"><!-- --></a>
                  <ul id="how_to_migrate_expression_sets_with_dep__ul_ug1_hgd_32c">
                    <li>Expression set - ES1 with version EV1</li>

                  </ul>
                </li>

              </ul>
              <p dir="ltr">EV1 variables:</p><a name="how_to_migrate_expression_sets_with_dep__ul_vg1_hgd_32c"><!-- --></a>
              <ul id="how_to_migrate_expression_sets_with_dep__ul_vg1_hgd_32c">
                <li dir="ltr">Input - IV1, IV2</li>

                <li dir="ltr">Output - OV1, OV2 </li>

              </ul>
              <p style="margin-bottom:0;">PES calls EV1 in the source org. Migrate PES and ES1 with EV1 to the target
                org.</p>
            </td>

            <td data-label="Changes to components" class="slds-cell-wrap" style="vertical-align:top;" headers="d15892e383 ">
              <p dir="ltr">In the source org, create EV2 in ES1 with the required changes.</p>
              <p dir="ltr">EV2 variables are different from EV1 variables.</p><a name="how_to_migrate_expression_sets_with_dep__ul_wg1_hgd_32c"><!-- --></a>
              <ul id="how_to_migrate_expression_sets_with_dep__ul_wg1_hgd_32c">
                <li dir="ltr">
                  <p dir="ltr">Input - IV1, IV2, IV3</p>
                </li>

                <li dir="ltr">
                  <p dir="ltr">Output - OV1</p>
                </li>

              </ul>
            </td>

            <td data-label="Migration Steps" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d15892e386 ">
              <p dir="ltr">Migration of EV2 to the target org fails.</p>
              <p dir="ltr">Here are the recommended migration steps.</p><a name="how_to_migrate_expression_sets_with_dep__ul_ehf_5gd_32c"><!-- --></a>
              <ul id="how_to_migrate_expression_sets_with_dep__ul_ehf_5gd_32c">
                <li dir="ltr">In the source org, save EV2 as a new expression set ES2. ES2 has
                  version EV2 with the updated logic.</li>

                <li dir="ltr">Migrate ES2 to the target org.</li>

                <li dir="ltr">Update PES ‌to call ES2 instead of ES1 in the target org.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>