---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75116b3cfa15d494230a8a834ac4f98d9fb5646a0b867442c88c00dde49cee13
title: User Permission Sets and Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_user_permission_sets_and_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_user_permission_sets_and_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c26a15f110e4724bbba5a59389451b117667122d9b4ba511b78dc33e9147fbc
description: The system applies APEX sharing rules only when the user has the relevant permission or access to the promotion record to be shared.
products:
  - Consumer Goods
release: "264"
---
# User Permission Sets and Access

The system applies APEX sharing rules only when the user has the relevant permission or access to the promotion record to be shared.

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

The permissions are:

- KAM permission set
- Sales User permission set when the promotion is of the Sellable Promotions type
- Manager of the anchor account or anchor account set of the promotion
- Read or Write access to the products of the promotion assigned via the Product Category Share (provided the products are in Promotion Product Share for the promotion)
- Read or Write access for the Promotion Category Share record associated with all the products in Promotion Product Share