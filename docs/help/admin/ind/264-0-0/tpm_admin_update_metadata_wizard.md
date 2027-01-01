---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f931f9d946043b519dfee1c59ef88a9ad0084f784eeeee640cb15473c573b4e
title: Update Metadata Wizard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_update_metadata_wizard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_update_metadata_wizard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c94c8cb613103e45be7b81362b22751c397da09e75c85bd72a1e8acbbe5ade4c
description: To ensure that the Brand field in the New Promotion page shows the picklist items, update the JSON structure of the NewPromotion metadata wizard record.
products:
  - Consumer Goods
release: "264"
---
# Update Metadata Wizard

To ensure that the Brand field in the New Promotion page shows the picklist items, update the JSON structure of the NewPromotion metadata wizard record.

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

1. From the App Launcher, find Metadata Wizard Configurations, and then select **Metadata Wizard Configurations**.
2. Click NewPromotions.
3. In the JSON structure, find the code snippet.
    
    ```
    {
          "type": "Picklist",
          "id": "productPicklist",
          "label": "Brand",
          "active": "{! promoTemplate.ProductDefinitionLevel == 'Promotion' }",
          "visible": "{! promoTemplate.ProductDefinitionLevel == 'Promotion' }",
          "source": {
            "class": "NewPromotionWizardCallable",
            "method": "getProducts",
            "params": {
              "level": "Brand"
            },
            "cache": true
          },
          "multiselect": true,
          "defaultValue": "{! _input_.criterion_3_product__c }",
          "outputProperty": "ProductFilter.Criteria.Brand"
        }
    ```
4. Replace this code snippet with:
    
    ```
    {
          "type": "Picklist",
          "id": "productPicklist",
          "label": "Brand",
          "active": "{! promoTemplate.ProductDefinitionLevel == 'Promotion' }",
          "visible": "{! promoTemplate.ProductDefinitionLevel == 'Promotion' }",
          "source": {
            "class": "NewPromotionWizardCallable",
            "method": "getProducts",
            "params": {
              "level": "Brand",
              "dateFrom": "{! promoDateFrom }",
              "dateThru": "{! promoDateThru }",
              "promotionTemplate": "{! promoTemplate.Id }",
              "accountOrAccountSet": "{! if(promoTemplate.AnchorType, if(promoTemplate.AnchorType == 'CustomerSet', promoAnchorAccountSet.Id, promoAnchorAccount.Id), '') }"
            },
            "cache": true
          },
          "multiselect": true,
          "defaultValue": "{! _input_.criterion_3_product__c }",
          "outputProperty": "ProductFilter.Criteria.Brand"
        }
    ```
5. Save your changes.