---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61d67c4ad1be4c7ebd22a8722288e3e7b59b0ef7c5384a9a3de362d249cb26f9
title: Migration Scenarios and Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/migration_scenarios_and_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.migration_scenarios_and_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7dbabcd405a669a9994723248d9255561cf84586d041d93242302853055ca92a
description: Let’s look at a few scenarios for migrating calculation matrices as decision matrices and calculation procedures as expression sets. Let’s also review the migration workflow for various states of the calculation matrices and calculation procedures.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Migration Scenarios and Workflow

Let’s look at a few scenarios for migrating calculation matrices as decision matrices and calculation procedures as expression sets. Let’s also review the migration workflow for various states of the calculation matrices and calculation procedures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Migration Scenarios and Workflow">
        <caption>Migration Scenarios and Workflow</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28675e72">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28675e75">Workflow</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d28675e72 ">Migrate a calculation procedure as an expression set. The calculation procedure is
              standalone.</td>

            <td data-label="Workflow" class="slds-cell-wrap" style="vertical-align:top;" headers="d28675e75 ">Migrate the calculation procedure as an expression set.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d28675e72 ">Migrate a calculation matrix as a decision matrix. The calculation matrix is
              standalone and isn’t used in a calculation procedure.</td>

            <td data-label="Workflow" class="slds-cell-wrap" style="vertical-align:top;" headers="d28675e75 ">
              <ol>
                <li>Identify the versions of the calculation matrix that have data.</li>

                <li>Download the data from the identified calculation matrix versions as CSV files. </li>

                <li>Migrate the calculation matrix as a decision matrix. <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                        <p dir="ltr">Only column headers are migrated.</p>
                      </div>
                    </div>
                  </div>
                </li>

                <li>To add row data to the migrated decision matrix, upload the CSV file that contains the
                  calculation matrix data to the relevant decision matrix version.</li>

                <li>Activate the decision matrix version that you want to use.</li>

              </ol>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d28675e72 ">Migrate a calculation procedure as an expression set. The calculation procedure
              references a calculation matrix.</td>

            <td data-label="Workflow" class="slds-cell-wrap" style="vertical-align:top;" headers="d28675e75 ">
              <ol>
                <li>Identify the active version of the calculation matrix that’s used in the calculation
                  procedure.</li>

                <li>Download the data from the active calculation matrix version as a CSV file. </li>

                <li>Migrate the calculation matrix as a decision matrix. <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                        <p dir="ltr">Only column headers are migrated.</p>
                      </div>
                    </div>
                  </div>
                </li>

                <li>To add row data to the migrated decision matrix, upload the CSV file that contains the
                  calculation matrix data to the relevant decision matrix version.</li>

                <li>Activate the decision matrix version that you want to use or activate at least one
                  version of the migrated decision matrix so that the calculation procedure can be migrated
                  as an expression set.</li>

                <li>Migrate the calculation procedure as an expression set.</li>

              </ol>
            </td>

          </tr>
        </tbody>
      </table>