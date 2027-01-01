---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db29677afcab11c6a26be90f7d9be4d81913e61865de4d4ba6eb7857557657c9
title: Fields that Support Promotion Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_fields_supporting_promotion_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_fields_supporting_promotion_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fdce09b3fb97ab39dcef786e0ebd3354503eb08e79a3c53520da4514540bb78
description: This table provides details on the back-end objects that store details about the products participating in a promotion and the user’s access rights on a product.
products:
  - Consumer Goods
release: "264"
---
# Fields that Support Promotion Sharing

This table provides details on the back-end objects that store details about the products participating in a promotion and the user’s access rights on a product.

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
          <tr><th class="slds-cell-wrap" scope="col" id="d52913e58">Object</th>
          <th class="slds-cell-wrap" scope="col" id="d52913e61">Label</th>
          <th class="slds-cell-wrap" scope="col" id="d52913e64">Field</th>
          <th class="slds-cell-wrap" scope="col" id="d52913e67">Description</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="Object" headers="d52913e58">Product_Category_Share__c</td>
          <td class="slds-cell-wrap" data-label="Label" headers="d52913e61">Product Manager</td>
          <td class="slds-cell-wrap" data-label="Field" headers="d52913e64">RecordTypeId</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d52913e67">
            <p>The record type of the user or user group. The possible values are:</p>
            <ul>
              <li>
                <p>User</p>
              </li>

              <li>
                <p>User Group</p>
              </li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Object" headers="d52913e58">-</td>
          <td class="slds-cell-wrap" data-label="Label" headers="d52913e61">-</td>
          <td class="slds-cell-wrap" data-label="Field" headers="d52913e64">Product__c</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d52913e67">The product for which the access rights are granted. The product level of the
            product stored in this field must either be Category or Brand.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Object" headers="d52913e58">-</td>
          <td class="slds-cell-wrap" data-label="Label" headers="d52913e61">-</td>
          <td class="slds-cell-wrap" data-label="Field" headers="d52913e64">SalesOrg__c</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d52913e67">
            <p>The sales org to which the product belongs.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Object" headers="d52913e58">-</td>
          <td class="slds-cell-wrap" data-label="Label" headers="d52913e61">-</td>
          <td class="slds-cell-wrap" data-label="Field" headers="d52913e64">User__c</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d52913e67">The user to whom the access rights are assigned. You must fill either this field
            or the User Group__c field.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Object" headers="d52913e58">-</td>
          <td class="slds-cell-wrap" data-label="Label" headers="d52913e61">-</td>
          <td class="slds-cell-wrap" data-label="Field" headers="d52913e64">User Group__c</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d52913e67">The user group for whom the access rights must be assigned. You must fill this
            field or the User field.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Object" headers="d52913e58">-</td>
          <td class="slds-cell-wrap" data-label="Label" headers="d52913e61">-</td>
          <td class="slds-cell-wrap" data-label="Field" headers="d52913e64">Account__c</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d52913e67">
            <p>The customer with respect to whom the product manager relation is defined for the
              user or user group.</p>
            <div>
              <p>Only the customers that belong to the same sales org as the user are available for
                selection.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If you leave this field empty, the user or user group is a product
                    manager of the product category with respect to all the customers in the sales
                    org.</div>
                </div>
              </div>
            </div>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Object" headers="d52913e58">-</td>
          <td class="slds-cell-wrap" data-label="Label" headers="d52913e61">-</td>
          <td class="slds-cell-wrap" data-label="Field" headers="d52913e64">Access__c</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d52913e67">The type of access that the user has on the product. The possible values are:<ul>
              <li>Read</li>
              <li>ReadWrite</li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Object" headers="d52913e58">-</td>
          <td class="slds-cell-wrap" data-label="Label" headers="d52913e61">-</td>
          <td class="slds-cell-wrap" data-label="Field" headers="d52913e64">Active</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d52913e67">Indicates whether the product manager record is active. The available options are:<ul>
              <li>Active</li>
              <li>Inactive</li>
            </ul>
            <p>When the system creates a product manager record, the value is set to
              Inactive.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Object" headers="d52913e58">-</td>
          <td class="slds-cell-wrap" data-label="Label" headers="d52913e61">-</td>
          <td class="slds-cell-wrap" data-label="Field" headers="d52913e64">User Setting__c</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d52913e67">The user settings with which the product category share is associated.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Object" headers="d52913e58">Promotion_Product_Share__c</td>
          <td class="slds-cell-wrap" data-label="Label" headers="d52913e61">Promotion Product Share</td>
          <td class="slds-cell-wrap" data-label="Field" headers="d52913e64">Name</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d52913e67">The name of the promotion product share record.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Object" headers="d52913e58">-</td>
          <td class="slds-cell-wrap" data-label="Label" headers="d52913e61">-</td>
          <td class="slds-cell-wrap" data-label="Field" headers="d52913e64">Promotion__c</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d52913e67">The promotion to which the categories are assigned.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Object" headers="d52913e58">-</td>
          <td class="slds-cell-wrap" data-label="Label" headers="d52913e61">-</td>
          <td class="slds-cell-wrap" data-label="Field" headers="d52913e64">Product__c</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d52913e67">The categories that are assigned to the promotion.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Object" headers="d52913e58">-</td>
          <td class="slds-cell-wrap" data-label="Label" headers="d52913e61">-</td>
          <td class="slds-cell-wrap" data-label="Field" headers="d52913e64">
            <p>Parent Promotion</p>
            <p>Product Share__c</p>
          </td>
          <td class="slds-cell-wrap" data-label="Description" headers="d52913e67">References the parent promotion link for this record.</td>
        </tr>
      </tbody></table>