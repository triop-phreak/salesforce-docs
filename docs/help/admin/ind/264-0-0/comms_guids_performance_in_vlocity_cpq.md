---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c4ab1831f95b7eaca7028600311775ce98e492c12958c6f1ee5effe04ed3cf5
title: GUIDs Performance in Industries CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_guids_performance_in_vlocity_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_guids_performance_in_vlocity_cpq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 672aee7750a57f43cd24be16d86207fe4c57d18730307995acab9913791b2e5d
description: The GUID performance feature is an optional performance enhancement. When enabled, the feature eliminates an expensive write operation from many common customer transactions, such as add-to-cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GUIDs Performance in Industries CPQ

The GUID performance feature is an optional performance enhancement. When enabled, the feature eliminates an expensive write operation from many common customer transactions, such as add-to-cart.

The existence of an ID value within the RootItemId\_\_c and ParentItemId\_\_c fields in the without-GUIDS case usually requires a separate DML to write after the DML that created the line items. The reason for the additional DML is that the ID values of the target line items are usually not available until after the write operation that created them is finished. This second write is not necessary when you enable the GUIDs performance feature unless you are creating new line items within containers that have not been converted to the new style because the new values are not Salesforce IDs.

In addition to immediate time savings, the GUIDs performance feature carries other benefits for the future, allowing existing features and to-be-developed features to potentially run faster by enabling them to issue minimal write operations (one). Also, the savings of the DML can have cascading benefits for other database operations on the same Salesforce org by reducing the overall database workload.

DMLs can be very expensive to execute so even though this change does not come without potential migration issues, the benefit is substantial both in immediate time savings and reducing the load on the database in general.

It is not possible to accurately quantify the time savings enabled by this feature because observed times for the affected write operations vary widely depending on factors such as the exact structure of the product being added, load on the Salesforce org, and many other conditions.

## Impact of Enabling GUIDs

Enabling the GUIDs feature impacts the following line item and asset types stored in the RootItemId\_\_c and ParentItemId\_\_c Vlocity-defined fields:

- Asset contained within an Account
- OrderItem contained within an Order
- OpportunityLineItem contained within an Opportunity
- QuoteLineItem contained within a Quote

For example, consider a simple product hierarchy with a root product named "Root Product" and a single child named "Child Product. The line items, which could be OrderItems within an Order container, but in fact could be any of the above types, might appear in the database without the GUID switch enabled:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301634e97">
              <p style="margin-bottom:0;">ID</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301634e103">
              <p style="margin-bottom:0;">AssetReferenceId__c</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301634e109">
              <p style="margin-bottom:0;">Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301634e115">
              <p style="margin-bottom:0;">ParentItemId__c</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301634e121">
              <p style="margin-bottom:0;">RootItemId__c</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e97 ">
              <p style="margin-bottom:0;">8024600000Nj76BAAR</p>
            </td>

            <td data-label="AssetReferenceId__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e103 ">
              <p style="margin-bottom:0;">77be5715-a534-cd6f-d634-7a23518de2be</p>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e109 ">
              <p style="margin-bottom:0;">Root Product</p>
            </td>

            <td data-label="ParentItemId__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e115 ">
              <p style="margin-bottom:0;">NULL</p>
            </td>

            <td data-label="RootItemId__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e121 ">
              <p style="margin-bottom:0;">8024600000Nj76BAAR</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e97 ">
              <p style="margin-bottom:0;">8024p00000NDeLWAA1</p>
            </td>

            <td data-label="AssetReferenceId__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e103 ">
              <p style="margin-bottom:0;">29465e8f-6521-794b-0f66-2ce1d93d4991</p>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e109 ">
              <p style="margin-bottom:0;">Child Product</p>
            </td>

            <td data-label="ParentItemId__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e115 ">
              <p style="margin-bottom:0;">8024600000Nj76BAAR</p>
            </td>

            <td data-label="RootItemId__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e121 ">
              <p style="margin-bottom:0;">8024600000Nj76BAAR</p>
            </td>

          </tr>
        </tbody>
      </table>

These are not all the fields present, but these are all the fields relevant to the GUID feature changes. The ParentItemId\_\_c values, when not null, and the RootItemIdValues\_\_c all match the target Salesforce ID (“Id”) of some row in the container. The ParentItemId\_\_c points to the ID of the immediate parent in the hierarchy and the RootItemId\_\_c field points to the line item at the root of the hierarchy. The AssetReferenceId\_\_c field value is not entirely relevant at this point, but it becomes relevant as you explore the with-GUID state of the records.

Consider the state of these same records as they would exist if written into an empty container with the GUID feature enabled:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301634e220">
              <p style="margin-bottom:0;">ID</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301634e226">
              <p style="margin-bottom:0;">AssetReferenceId__c</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301634e232">
              <p style="margin-bottom:0;">Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301634e238">
              <p style="margin-bottom:0;">ParentItemId__c</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301634e244">
              <p style="margin-bottom:0;">RootItemId__c</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e220 ">
              <p style="margin-bottom:0;">8024600000Nj76BAAR</p>
            </td>

            <td data-label="AssetReferenceId__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e226 ">
              <p style="margin-bottom:0;">77be5715-a534-cd6f-d634-7a23518de2be</p>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e232 ">
              <p style="margin-bottom:0;">Root Product</p>
            </td>

            <td data-label="ParentItemId__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e238 ">
              <p style="margin-bottom:0;">NULL</p>
            </td>

            <td data-label="RootItemId__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e244 ">
              <p style="margin-bottom:0;">77be5715-a534-cd6f-d634-7a23518de2be</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e220 ">
              <p style="margin-bottom:0;">8024p00000NDeLWAA1</p>
            </td>

            <td data-label="AssetReferenceId__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e226 ">
              <p style="margin-bottom:0;">29465e8f-6521-794b-0f66-2ce1d93d4991</p>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e232 ">
              <p style="margin-bottom:0;">Child Product</p>
            </td>

            <td data-label="ParentItemId__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e238 ">
              <p style="margin-bottom:0;">77be5715-a534-cd6f-d634-7a23518de2be</p>
            </td>

            <td data-label="RootItemId__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d301634e244 ">
              <p style="margin-bottom:0;">77be5715-a534-cd6f-d634-7a23518de2be</p>
            </td>

          </tr>
        </tbody>
      </table>

Note that the ParentItemId\_\_c and RootItemId\_\_c values no longer match the target line item’s ID field but instead match the target line items’ AssetReferenceId\_\_c field. The hierarchy defined is the same in both cases, without GUID, and with GUID, but the type of value within the hierarchy fields is different.

Also, note that neither the GUID nor without GUID examples mix the value styles. There is not, for instance, one-row using Salesforce IDs and another using AssetReferenceId\_\_c values in the two fields. Line items or assets in a single container do not mix styles even with the GUID switch on.

The ParentItemId\_\_c and RootItemId\_\_c fields point to the AssetReferenceId\_\_c value of the relevant line item in the hierarchy instead of the Salesforce ID of those line items.

## Handling of Legacy Records

You do not have to migrate legacy records in the customer database that contain values written before you enabled the GUID switch because those records already have proper functionality. However, if you proactively change the records to the new style, more types of transactions, including MACDs writing to older-style accounts with older-style assets, experience the performance benefits of the GUID feature. Salesforce Salesforce provides customers with a background job capable of making these changes proactively.

Once you enable the GUID switch, existing containers are not immediately converted to the new data format. Instead, Vlocity code can detect and handle either of the two formats to allow proper functionality while existing data is migrated using the supplied background process (or not, the migration is optional).

## Custom Code

Ensure all such custom code is inspected and modified before enabling the GUID feature. It is possible that a customer installation has code that is sensitive to this change.

- **[Enable GUIDs for Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_enable_guids.htm&release=264.0.0&type=5)**  
    To enable the GUID performance feature: