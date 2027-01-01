---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b402d150af9cd1b0db7064842df294c67eaa463136eb5d65840df955aba4fd2d
title: How Warranty Claim Information Is Represented in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_claims_concept.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claims_concept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e02b9a3f900c92bf0b0ad4e50471eb6639a7e64ced9072a19c84048767a3119a
description: Learn how you can capture information about warranty claims, defective assets, existing warranty coverage, and expenses incurred to repair defective assets.
products:
  - Manufacturing
release: "264"
---
# How Warranty Claim Information Is Represented in Manufacturing Cloud

Learn how you can capture information about warranty claims, defective assets, existing warranty coverage, and expenses incurred to repair defective assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117895e66">Requirement</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117895e69">Action</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117895e72">Example</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d117895e66 ">A partner wants to request a manufacturer to authorize the labor services to be
            performed and the parts to be replaced to rectify defective products before performing the
            labor.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d117895e69 ">Create Claim records of the Pre Warranty Authorization type.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d117895e72 ">Oyster World Drillers, a partner, submits a warranty claim to Marine Exploration
            Corporation, a manufacturer.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d117895e66 ">A partner wants to submit a warranty claim to be reimbursed for the labor services
            performed and parts replaced to rectify multiple defective assets.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d117895e69 ">Create Claim records of the Warranty Claim type.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d117895e72 ">Oyster World Drillers, a partner, submits a warranty claim for their malfunctioning
            generators to Marine Exploration Corporation, a manufacturer.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d117895e66 ">A partner wants to specify the asset on which the claim is made with details like usage
            and fault date.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d117895e69 ">Create Claim Item records.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d117895e72 ">
            <p>Oyster World Drillers creates the following claim items:</p>
            <ul>
              <li>A claim item for their Marine Generator Gold Y JS0609 asset.</li>
              <li>A claim item for their Marine Generator Silver Z MS2605 asset.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d117895e66 ">A partner wants record information about multiple causal parts in each defective asset
            and the asset’s associated warranties.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d117895e69 ">Create Claim Coverage records.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d117895e72 ">
            <p>Oyster World Drillers creates the following claim coverages:</p>
            <ul>
              <li>A claim coverage for the overheating rotor control in the Generator Gold Y JS0609
                asset.</li>
              <li>A claim coverage for the malfunctioning generator regulator in the Generator Gold Y
                JS0609 asset.</li>
              <li>A claim coverage for the jammed air filter in the Marine Generator Silver Z MS2605
                asset.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d117895e66 ">A partner wants to describe the labor services and part replacements that are made to
            rectify the issues caused by a causal part in a defective asset.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d117895e69 ">Create Claim Coverage Payment Detail records.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d117895e72 ">
            <p>Oyster World Drillers creates the following claim coverage payment details:</p>
            <ul>
              <li>A claim coverage payment detail for the replacement of the rotor in the Generator Gold Y
                JS0609 asset, with a claimed amount of $1,080.</li>
              <li>A claim coverage payment detail for the labor charge for the repair of the generator
                regulator in the Generator Gold Y JS0609 asset, with a claimed amount of $1,930.</li>
              <li>A claim coverage payment detail for the expense for a technician visit to repair the air
                filter in the Marine Generator Silver Z MS2605 asset, with a claimed amount of $3,800.</li>
              <li>A claim coverage payment detail for the cleaning of the piston set in the Marine
                Generator Silver Z MS2605 asset, with a claimed amount of $600.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d117895e66 ">A partner wants to associate stakeholders that are involved with the warranty
            claim.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d117895e69 ">Create Claim Participant records.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d117895e72 ">Oyster World Drillers, a partner creates claim participants to associate a service
            technician and a claim expert to the warranty claim.</td>

        </tr>
      </tbody>
    </table>