---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58fe3d687a0dbdd292c460956196833fee441452f7b84b95738b2db4b4541d56
title: Soft Limits of Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_payments_soft_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_payments_soft_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bbdab0e9e43940ea448c70e0c07188ad36e9958b23d6b62e42feca102986468
description: Promotions involve compensating retailers for promotion tactics. This compensation is reflected in TPM as claims linked to the associated tactic.
products:
  - Consumer Goods
release: "264"
---
# Soft Limits of Claims

Promotions involve compensating retailers for promotion tactics. This compensation is reflected in TPM as claims linked to the associated tactic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d117199e60">Technical Name</th>
            <th class="slds-cell-wrap" scope="col" id="d117199e63">Dimension</th>
            <th class="slds-cell-wrap" scope="col" id="d117199e66"> Description</th>
            <th class="slds-cell-wrap" scope="col" id="d117199e69">Soft Limit per org </th>
            <th class="slds-cell-wrap" scope="col" id="d117199e72">Validated?</th>
            <th class="slds-cell-wrap" scope="col" id="d117199e76">Comments</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d117199e60">
              <p>PaymentMaxPaymentTactics </p>
            </td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d117199e63">
              <p>Max number of claim tactics for a claim</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d117199e66">The maximum number of claim tactics that can be linked to a claim.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d117199e69">100</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d117199e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d117199e76">
              —
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This limit is applicable only when the Enable Claim Overwrite option is selected for
                    the corresponding sales org.</div>
                </div>
              </div>

            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d117199e60">
              <p>PaymentTacticMaxNumberManu-alInputs</p>
            </td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d117199e63">
              <p>Max number of manual inputs for a claim tactic</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d117199e66">The maximum number of manual input records that can be added to a claim
              tactic.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d117199e69">500</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d117199e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d117199e76">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d117199e60">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d117199e63">
              <p>Max number of products per claim tactic</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d117199e66">The maximum number of products that can be added to a claim tactic.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d117199e69">2000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d117199e72">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d117199e76">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d117199e60">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d117199e63">
              <p>Max number of products per claim</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d117199e66">The maximum number of products that can be added to a claim.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d117199e69">20,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d117199e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d117199e76">Though the total number of products per claim is 20,000, the total number of
              different product is 9,000.</td>
          </tr>
        </tbody></table>