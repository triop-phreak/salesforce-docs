---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81be265cf9e2cd2b69dd4892bda2fd7658a794ffb283bbb9636f8128bae3652e
title: Unmapped Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_unmap_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_unmap_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35218a0963c9be7f0308bb5ecd90278b017bb8f7236048318f1957d5ea55ab89
description: When you upload a static resource file by using dataloader.io, don't map these fields.
products:
  - Consumer Goods
release: "264"
---
# Unmapped Fields

When you upload a static resource file by using dataloader.io, don't map these fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7871e63">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7871e66">Field</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e63 ">Customer Template</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e66 ">
              <ul>
                <li>recordtype.name</li>

                <li>kpi_set_plan_dependent</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e63 ">Product Template</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e66 ">recordtype.name</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e63 ">Sales Organization</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e66 ">
              <ul>
                <li>custom_calendar__r.ExternalId__c</li>

                <li>default_tactic_fund_template__r.name</li>

                <li>week_day_share_profile__c</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e63 ">Pricing Condition Template</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e66 ">recordtype.name</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e63 ">Order Template</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e66 ">recordtype.name</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e63 ">Order Item Template</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e66 ">recordtype.name</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e63 ">Promotion Template</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e66 ">
              <ul>
                <li>recordtype.name</li>

                <li>adjustment_kpi_1__r.HKey</li>

                <li>kpi_set__r.name</li>

                <li>ui_contract__r.Description</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e63 ">Promotion Template Hierarchy</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e66 ">
              <ul>
                <li>child_promo_relevant_kpi_definition_1__r.name</li>

                <li>child_promo_relevant_kpi_definition_2__r.name</li>

                <li>child_promo_relevant_kpi_definition_3__r.name</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e63 ">Tactic Template</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e66 ">
              <ul>
                <li>condition_source_kpi__r.name</li>

                <li>ui_contract__r.Description</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e63 ">Data Type</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7871e66 ">recordtype.name</td>

          </tr>
        </tbody>
      </table>