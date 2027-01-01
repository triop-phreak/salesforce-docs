---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c03bf0359be4d5c650933a130e80bcc8535fdb5725c318eaa3b1fc5588cd60b
title: Use Automotive Cloud and Insurance with Digital Insurance 2.0
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_insurance_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_insurance_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d689463374dd53c8a2b9aff85798caa08196e9c4824c8d79384e20ae883591d9
description: Enable both Automotive Cloud and Insurance with Digital Insurance 2.0 in a single org so that vehicle-centric and insurance-centric teams share a common foundation. Sell, service, and adjudicate Automotive insurance against the same Vehicle and Asset records that power your warranty and dealer workflows.
products:
  - Automotive
release: "264"
---
# Use Automotive Cloud and Insurance with Digital Insurance 2.0

Enable both Automotive Cloud and Insurance with Digital Insurance 2.0 in a single org so that vehicle-centric and insurance-centric teams share a common foundation. Sell, service, and adjudicate Automotive insurance against the same Vehicle and Asset records that power your warranty and dealer workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

These editions and add-ons are available in Lightning Experience.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142257e74">Capability</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142257e77">Required Add-On Licenses</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d142257e74 ">Automotive Cloud</td>

          <td data-label="Required Add-On Licenses" class="slds-cell-wrap" style="vertical-align:top;" headers="d142257e77 ">
            <ul>
              <li>AutomotiveFoundationAddOn</li>

              <li>AutomotiveFoundationForExprcCloudAddOn</li>

              <li>AutomotiveSchedulerAddOn</li>

              <li>AutomotiveSchedulerForExprcCloudAddOn</li>

              <li>AutomotiveForExperienceCloudAddOn</li>

              <li>AutomotiveDealerEssentialsAddOn</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d142257e74 ">Vehicle and Asset Finance</td>

          <td data-label="Required Add-On Licenses" class="slds-cell-wrap" style="vertical-align:top;" headers="d142257e77 ">
            <ul>
              <li>VehicleAndAssetFinanceFndtnAddOn</li>

              <li>VehicleAndAssetFinFndtnExprcAddOn</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d142257e74 ">Warranty Lifecycle Management</td>

          <td data-label="Required Add-On Licenses" class="slds-cell-wrap" style="vertical-align:top;" headers="d142257e77 ">
            <ul>
              <li>WarrantyLifecycleMgmtAddOn</li>

              <li>WarrantyMgmtForExprcCloudAddOn</li>

              <li>WarrantyClaimsForFieldServiceAddOn</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d142257e74 ">Insurance with Digital Insurance 2.0 — Product Administration</td>

          <td data-label="Required Add-On Licenses" class="slds-cell-wrap" style="vertical-align:top;" headers="d142257e77 ">
            <ul>
              <li>DigitalInsuranceProductAdminAddon</li>

              <li>DigitalInsProductAdminCCAddon</li>

              <li>DigitalInsProductAdminPCAddon</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d142257e74 ">Insurance with Digital Insurance 2.0 — Policy Administration</td>

          <td data-label="Required Add-On Licenses" class="slds-cell-wrap" style="vertical-align:top;" headers="d142257e77 ">
            <ul>
              <li>DigitalInsurancePolicyAdminAddon</li>

              <li>DigitalInsPolicyAdminCCAddon</li>

              <li>DigitalInsPolicyAdminPCAddon</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## What You Can Do With Automotive Cloud and Insurance Together

When both clouds are provisioned in the same org, the following business processes coexist on a shared data model:

- **Insurance product administration**: Build and manage Digital Insurance 2.0 products, decision matrices, recipes, pricing procedures, and insurance contexts alongside Automotive product catalogs.
- **Policy administration**: Quote, issue, modify, renew, and cancel Automotive insurance policies that reference vehicle assets owned by your Automotive Cloud customers.
- **Automotive claims**: Process vehicle warranty and damage claims through the Automotive claim lifecycle, including coverage adjudication and payment.
- **Warranty claims**: Validate warranty eligibility, adjudicate, and issue payments for claims tied to a vehicle or asset.
- **Insurance claims:** Create insurance claims against a policy whose insured asset is a vehicle, and generate Claim Coverage and Claim Coverage Payment Detail records.
- **Mixed-coverage scenarios**: Process claims for vehicles that are simultaneously covered by an Automotive Cloud warranty and an active insurance policy.

## How the Data Models Connect

Automotive Cloud and Insurance with Digital Insurance 2.0 share the standard Asset object as the integration point.

- Each Vehicle record has a 1:1 lookup to an Asset record.
- The Asset record is the insured object referenced by the insurance Quote and resulting Insurance Policy.
- Insurance Policy Asset records connect issued policies back to the same Asset, which in turn maps back to the Vehicle.
- Claim records reference the Asset, so a single vehicle can carry both warranty claims and insurance claims through its lifecycle.

Note: Make sure to define the Asset Record Name attribute on your Automotive insurance product classification that uses Asset as the reference object and Id as the reference field. Configure the attribute as a lookup so quote and policy users can select the insured vehicle's Asset record at runtime.

## Modify, Renew, and Cancel a Policy

From the Insurance Policy record, you can:

- **Modify policy**: Reprice and rewrite the policy with updated quote details for a new effective period.
- **Reprice and renew**: Generate a renewal policy with a new policy number, name, and effective dates. The renewed policy retains its reference to the original policy.
- **Cancel policy**: Cancel the policy by entering an effective cancellation date to get the refund details for premium, fee, and tax.

The Policy detail page shows policy structure, policy line items by coverage, with effective dates and premium totals at every level.

- **[Set Up Automotive Cloud and Insurance](https://help.salesforce.com/s/articleView?id=ind.auto_insurance_setup_parent.htm&release=264.0.0&type=5)**  
    Set up Automotive Cloud and Insurance with Digital Insurance 2.0.