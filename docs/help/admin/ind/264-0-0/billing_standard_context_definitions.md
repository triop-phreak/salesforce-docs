---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdcb6a6d24c88fe7520880c6572f4471310a9c0908ebf3409c7439b719eb8e5f
title: Standard Context Definitions for Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_standard_context_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_standard_context_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 306d965096d134fcd0829c8c0530a3a0a44b9720331f25a42b6267f6b833a31a
description: After you turn on Context Service, you can access the standard context definitions that are available with Billing.
products:
  - Revenue Cloud
release: "264"
---
# Standard Context Definitions for Billing

After you turn on Context Service, you can access the standard context definitions that are available with Billing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
            with <span>Revenue Cloud</span></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>The BillingContext context definition is available with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the <span>Revenue Cloud</span> Advanced license or the <span>Revenue Cloud</span> Billing
                license</a>.</p>
            <p style="margin-bottom:0;">The StandaloneBillingContext context definition is available only with the <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the <span>Revenue Cloud</span> Billing license</a>. Contact your Salesforce
              account executive for more information.</p>
          </td>

        </tr>
      </tbody>
    </table>

Billing provides two standard context definitions. For optimal integration and a simplified setup, we recommend that you [extend the standard context definitions](https://help.salesforce.com/s/articleView?language=en_US&id=ind.context_service_extend_context_definitions.htm&type=5) and then use the extended context definitions.

## BillingContext Context Definition

The Create Billing Schedules for Orders API uses the BillingContext context definition to hydrate the data of orders to create billing schedules. This context definition maps order data to structured billing configurations and has these mappings:

- The OrderEntitiesMapping is the source mapping that maps Order fields to the billing transaction context nodes. The billing transaction nodes outline the structure, interpretation, and processing of billing-related data.
- The BSGEntitiesMapping is the target mapping that maps the billing schedule context nodes to the fields of the Billing Schedule, Billing Schedule Group, and Billing Schedule Group Relationship objects. This mapping ensures that Order data is properly transferred to the appropriate Billing Schedule, Billing Schedule Group, and Billing Schedule Group Relationship fields.

On the Billing Settings page, [select the extended context definition and context mapping that you want the Create Billing Schedules for Orders API to use](https://help.salesforce.com/s/articleView?id=ind.billing_set_up_context_definition.htm&release=264.0.0&type=5 "The Create Billing Schedules for Orders API uses Context Service to hydrate the data of orders to create billing schedules. Before using this API, select a context definition and its mapping that you want the API to use.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

From Summer ’25 you can't sync existing context definitions that were either cloned or extended from the standard BillingContext context definition. To fix this issue, use the [Context Attribute Mapping API](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_attribute_mapping.htm) to delete duplicate BSGEntitiesMapping attribute mappings.

- BillingTransactionSource attribute of the BillingSchedule node to Reference attribute of the BillingSchedule object.
- BillingTransactionItemSource attribute of the BillingSchedule node to the ReferenceItem attribute of the BillingSchedule object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Before Winter ’27, Billing used only date values when it converted orders to billing schedules, which can shift by a day when time zones differ. Salesforce creates an Order Item Detail (OID) record in scenarios such as a negative amendment or an order cancellation. When you cancel an order, Salesforce creates a cancellation order with a related OID record. The OID stores the Effective From and Effective To values as Datetime fields. Starting Winter ’27 and later, Billing converts these Datetime field values using the time zone of the related order item. It then copies Effective From to Billing Schedule Start Date and Effective To to Billing Schedule End Date fields. To use this capability, sync your extended BillingContext context definition. See Upgrade a Context Definition.

## StandaloneBillingContext Context Definition

The Create Standalone Billing Schedules API uses the StandaloneBillingContext context definition to hydrate the data of transactions to create billing schedules. This context definition has these mappings:

- The TransactionMapping maps the fields of the transaction to the attributes of the Transaction node.
- The BSGEntitiesMapping maps the attributes of the Billing Schedule, Billing Schedule Group, and Billing Schedule Group Relationship context nodes to the fields of the corresponding Salesforce objects.