---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bb2b135e1d067500499861f92b5fa545b0a5ed07a7a241f32b1ddac606dad54
title: Prerequisites for Penny Perfect Pricing (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_enable_advanced_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_enable_advanced_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb3cb0a1e1dcb56bc24b20b0e2a1f3ea66abb5f3159086215f71a29430154811
description: Before you use Penny Perfect Pricing for Consumer Goods Cloud, you must complete a few tasks such as schedule the pricing worker batch, configure translations for picklist values, configure customer data, and populate data in the Complex Pricing Condition object.
products:
  - Consumer Goods
release: "264"
---
# Prerequisites for Penny Perfect Pricing (Enhanced Model)

Before you use Penny Perfect Pricing for Consumer Goods Cloud, you must complete a few tasks such as schedule the pricing worker batch, configure translations for picklist values, configure customer data, and populate data in the Complex Pricing Condition object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Versions of Penny Perfect Pricing

Penny Perfect Pricing is available in two versions. This topic covers the version in the Consumer Goods Cloud Enhanced Model, which is delivered as a managed package. This version calculates order prices in the Consumer Goods Cloud desktop app and the Consumer Goods Cloud offline mobile app. Its pricing objects use the `cgcloud__` namespace, such as `cgcloud__CP_Calculation_Schema__c`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note The on-platform version of Penny Perfect Pricing is shared by Consumer Goods Cloud, Manufacturing Cloud, and Automotive Cloud. It uses standard objects, such as Pricing Calculation Schema and External Pricing Key Value. If your org uses the on-platform version, see [Penny Perfect Pricing](https://help.salesforce.com/s/articleView?id=xcloud.ppp_parent.htm&language=en_US). If you're not sure which version your org uses, check with your Salesforce admin.

## Prerequisite Tasks

To use the Penny Perfect Pricing feature, complete these prerequisites.

- **[Run the Pricing Worker Batch (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_schedule_pppserver.htm&release=264.0.0&type=5)**  
    To have the latest pricing conditions in the system, schedule the `ScheduleCGCloudServiceComplexPricing` APEX class that condenses information from complex pricing tables and creates pricing conditions as JSON text.
- **[Add Picklist Values to the Order Template Object (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_picklist_order_template.htm&release=264.0.0&type=5)**  
    Make sure that you have the required picklist values for the Compute Price field in Order Template.
- **[Translate Order Template Picklist Values (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_translation_picklist_values.htm&release=264.0.0&type=5)**  
    Add translations for the picklist values in the Compute Price field in the Order Template object.
- **[Set Attribute Values in Order Template (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_map_attributes.htm&release=264.0.0&type=5)**  
    To use Penny Perfect Pricing for orders, make sure that these attributes are set in the Order Template object.
- **[Configure Customer Data for Penny Perfect Pricing (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_configure_customer_data.htm&release=264.0.0&type=5)**  
    Before placing orders with Penny Perfect Pricing, configure customer data to organize the account roles and account trade org hierarchy.
- **[Populate Complex Pricing Condition Hash Values (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_update_pricing_condition_object.htm&release=264.0.0&type=5)**  
    To populate or update the correct hash values (merge key, pricing condition template, and key type) in the `TemplateKeyTypeMergedKeyHash__c` column for pricing condition records, run the manual batch process. This process is a one-time activity.