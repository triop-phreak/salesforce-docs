---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e9cdbf2769800929aef637851a64c010670e766fca8d3aff14f54876305c10a
title: Limitations for the CME MP and RC Coexistence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_limitations_for_the_cme_mp_and_rc_coexistence.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_limitations_for_the_cme_mp_and_rc_coexistence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c06330ad5ae319551726148df68b69f76b9133dc5efc34627227defb5d3e5680
description: Running CME MP and RC on a shared org introduces limitations around account-level assetization, managed-package triggers, and platform behaviors. Behaviors such as global search and platform events are inherently org-wide and cannot be scoped per application. Most limitations carry no functional impact today; interim guidance and workarounds are provided where available, considering the remaining items for future validation.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Limitations for the CME MP and RC Coexistence

Running CME MP and RC on a shared org introduces limitations around account-level assetization, managed-package triggers, and platform behaviors. Behaviors such as global search and platform events are inherently org-wide and cannot be scoped per application. Most limitations carry no functional impact today; interim guidance and workarounds are provided where available, considering the remaining items for future validation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160790e67">Limitations</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160790e70">Recommended Interim Guidance</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d160790e67 ">Assetization across accounts - Submitting a CME MP order to an account that
              holds RC assets fails. The reverse works. This is driven by account data and applies
              under both operating models.</td>

            <td data-label="Recommended Interim Guidance" class="slds-cell-wrap" style="vertical-align:top;" headers="d160790e70 ">Maintain separate accounts per engine, one for CME MP and one for RC. The
              exception is an account that already has RC; you can add CME MP to it.</td>

          </tr>
          <tr class="">
            <td data-label="Limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d160790e67 ">Managed package orphan child records - A managed trigger creates extra child
              records per product regardless of apps (CME MP and RC). No functional break, but
              adds rows to managed-package tables.</td>

            <td data-label="Recommended Interim Guidance" class="slds-cell-wrap" style="vertical-align:top;" headers="d160790e70 ">No workaround yet. No functional impact.</td>

          </tr>
          <tr class="">
            <td data-label="Limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d160790e67 ">Managed package admin jobs without an app (CME MP and RC) filter. A few jobs
              operate on all records; subscribers cannot modify their queries. These jobs update
              only CME MP specific fields, so there is no RC functional impact.</td>

            <td data-label="Recommended Interim Guidance" class="slds-cell-wrap" style="vertical-align:top;" headers="d160790e70 ">No workaround yet. No functional impact.</td>

          </tr>
          <tr class="">
            <td data-label="Limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d160790e67 ">Managed-package triggers under a user with no CME MP license — may run and
              reference fields outside the user’s access and log silent errors; no functional
              impact is expected.</td>

            <td data-label="Recommended Interim Guidance" class="slds-cell-wrap" style="vertical-align:top;" headers="d160790e70 ">Behavior can vary with your configuration — validate in your
              environment.</td>

          </tr>
          <tr class="">
            <td data-label="Limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d160790e67 "> Managed-package triggers cannot be disabled per app (CME MP and RC) - They
              fire on shared records in every context.</td>

            <td data-label="Recommended Interim Guidance" class="slds-cell-wrap" style="vertical-align:top;" headers="d160790e70 ">Make custom automation source-aware.</td>

          </tr>
          <tr class="">
            <td data-label="Limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d160790e67 ">Related lists on shared parents are app-agnostic by default.</td>

            <td data-label="Recommended Interim Guidance" class="slds-cell-wrap" style="vertical-align:top;" headers="d160790e70 ">
              <p style="margin-bottom:0;">Use paired, record-type-filtered related-list components for CME MP and RC.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d160790e67 ">Move, Add, Change, Disconnect (MACD) scenarios currently not verified.</td>

            <td data-label="Recommended Interim Guidance" class="slds-cell-wrap" style="vertical-align:top;" headers="d160790e70 ">Validate it in the customer-specific org for your implementation.</td>

          </tr>
          <tr class="">
            <td data-label="Limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d160790e67 ">Standing platform behaviors (Salesforce-native) - Global search is org-wide and
              not application-aware; standard list-view buttons cannot be made application-aware;
              PricebookEntry has no record type; platform-event subscribers cannot be
              application-scoped and have no cross-application ordering guarantee.</td>

            <td data-label="Recommended Interim Guidance" class="slds-cell-wrap" style="vertical-align:top;" headers="d160790e70 ">Design the boundary through configuration patterns. Refer to individual
              sections above.</td>

          </tr>
        </tbody>
      </table>