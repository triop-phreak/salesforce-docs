---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0be24e0c4dfa2f0ac85e5d5229b39d97f4207d8e6e0e1bb8d95698f596f81ff9
title: Technical Background for Promotion Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_technical_background.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_technical_background.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afd12bd9b391a98604b4a77dc84619a0c9c4ef877ca0c85a279e499fdc9f422c
description: This section provides details on the technicalities involved in implementing the promotion sharing feature.
products:
  - Consumer Goods
release: "264"
---
# Technical Background for Promotion Sharing

This section provides details on the technicalities involved in implementing the promotion sharing feature.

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

- **[Fields that Support Promotion Sharing](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_fields_supporting_promotion_sharing.htm&release=264.0.0&type=5)**  
    This table provides details on the back-end objects that store details about the products participating in a promotion and the user’s access rights on a product.
- **[Apex Sharing Rules](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_apex_sharing_rules.htm&release=264.0.0&type=5)**  
    The system uses core APEX sharing rules to determine the promotions that are accessible by a user.
- **[User Permission Sets and Access](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_user_permission_sets_and_access.htm&release=264.0.0&type=5)**  
    The system applies APEX sharing rules only when the user has the relevant permission or access to the promotion record to be shared.