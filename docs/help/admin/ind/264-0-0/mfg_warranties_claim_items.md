---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ec8f4f746278678aeac7f09a7621ea965b04bbd709946aec43f136cae711fba
title: Claim Item Fields in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_claim_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claim_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9221f52dc8f4f4bc24946972b3301b2cecc6f7cefb65c2c8014b768a3a01a4e1
description: Create Claim Item records to capture information about the work to be performed on a defective asset related to a claim. Record granular information about a defective asset such as its usage, fault date, and repair date. Review the fields available on the Claim Item record.
products:
  - Manufacturing
release: "264"
---
# Claim Item Fields in Manufacturing Cloud

Create Claim Item records to capture information about the work to be performed on a defective asset related to a claim. Record granular information about a defective asset such as its usage, fault date, and repair date. Review the fields available on the Claim Item record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Warranty claims adjudicators and partners can use Claim Item records to capture information for different purposes. To determine the level of access of each persona to different fields, customize the Claim Item record page layout and field-level security settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:31.948881789137378%">
          <col style="width:34.82428115015975%">
          <col style="width:33.22683706070288%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119036e71">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119036e74">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119036e77">Usage</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e71 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e74 ">Name of the item that’s included in the claim.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e77 ">Specified by partners while submitting a claim item.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e71 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e74 ">The description of the claim item.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e77 ">Specified by partners while submitting a claim item.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e71 ">Asset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e74 ">The asset that’s associated with the claim.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e77 ">Specified by partners while submitting a claim item.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e71 ">Claim</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e74 ">The parent claim that includes this claim item.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e77 ">Specified by partners while submitting a claim item.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e71 ">Claim Participant</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e74 ">The claim participant that’s associated with the claim item.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e77 ">Specified by partners while submitting a claim item.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e71 ">Category</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e74 ">
              <p>Specifies the category of the claim item.</p>
              <ul>
                <li>Parent Asset</li>
                <li>Claim Asset</li>
                <li>Damaged Property</li>
                <li>Involved Injury</li>
              </ul>
            </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e77 ">Specified by partners while submitting a claim item.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e71 ">Current Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e74 ">The location of the claim item.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e77 ">Specified by partners while submitting a claim item.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e71 ">Fault Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e74 ">The date of occurrence of the fault in the asset.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e77 ">Specified by partners while submitting a claim item.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e71 ">Repair Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e74 ">The date of repair of the asset.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e77 ">Specified by partners or claim adjudicators, or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e71 ">Asset Usage Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e74 ">The usage value for the asset at the time of occurrence of the fault.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e77 ">Specified by partners while submitting a claim item.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e71 ">Asset Usage Unit of Measure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e74 ">The unit of measure for the usage value of the asset.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d119036e77 ">Specified by partners while submitting a claim item.</td>

          </tr>
        </tbody>
      </table>

![A Claim Item record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/claim_item.png)