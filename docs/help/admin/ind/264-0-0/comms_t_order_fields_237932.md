---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d97df2bca154e2371d87c2526dab4f65f881fced8257b0a684753a8b7367ac5
title: Inventory Items Technical Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_fields_237932.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_fields_237932.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e919586e08180d1f314e6e53901339b73dc2daa3e8871bf8a28e5c700d9386f
description: "When an order is submitted from Salesforce to AWS, Apex code analyses what fields need to be sent to AWS. Not all fields are sent. The processing logic is:"
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Inventory Items Technical Fields

When an order is submitted from Salesforce to AWS, Apex code analyses what fields need to be sent to AWS. Not all fields are sent. The processing logic is:

1. OM takes some default mandatory set of fields. Very few fields are required by core OM
2. OM takes all fields and attributes that are indicated in decomposition relationships, in mapping rules and in conditions from source products.
3. OM checks orchestration scenarios linked to source products, checks their conditions, and takes these fields and attributes as well. OM does not check decomposed products because decomposition does not happen at this stage.

## Inventory Items Technical Details

The decomposition rules define a source and target for decomposition. The source is typically a commercial product and the destination is a technical specification (CFS/RFS, etc.). When multi-stage decomposition is used, the source can be a technical specification. Instances of a decomposition rule are saved as entries in the Inventory Item Decomposition Relationship (vlocity\_cmt\_\_InventoryItemDecompositionRelationship\_\_c) table. This table is where Inventory Items are linked to the Asset/Inventory Item.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50781e67">
              <p style="margin-bottom:0;">Field API Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50781e73">
              <p style="margin-bottom:0;">Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50781e79">
              <p style="margin-bottom:0;">Relates To</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50781e85">
              <p style="margin-bottom:0;">Value Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e67 ">
              <p style="margin-bottom:0;">CreatedById</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e73 ">
              <p style="margin-bottom:0;">Created By ID</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e79 ">
              <p style="margin-bottom:0;">Salesforce</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e85 ">
              <p style="margin-bottom:0;">ID of the user who created the item, which is useful for queries and
                reporting.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e67 ">
              <p style="margin-bottom:0;">CreatedDate</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e73 ">
              <p style="margin-bottom:0;">Created Date</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e79 ">
              <p style="margin-bottom:0;">Salesforce</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e85 ">
              <p style="margin-bottom:0;">Date when the Item was created. Useful for queries and
                reporting.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e67 ">
              <p style="margin-bottom:0;">Id</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e73 ">
              <p style="margin-bottom:0;">Record ID</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e79 ">
              <p style="margin-bottom:0;">Salesforce</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e85 ">
              <p style="margin-bottom:0;">Salesforce ID of the Item, starting with
                <code>a6a</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e67 ">
              <p style="margin-bottom:0;">IsDeleted</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e73 ">
              <p style="margin-bottom:0;">Deleted</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e79 ">
              <p style="margin-bottom:0;">Salesforce</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e85 ">
              <p style="margin-bottom:0;">Identifies whether the item was deleted. Set to false</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e67 ">
              <p style="margin-bottom:0;">LastModifiedById</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e73 ">
              <p style="margin-bottom:0;">Last Modified By ID</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e79 ">
              <p style="margin-bottom:0;">Salesforce</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e85 ">
              <p style="margin-bottom:0;">ID of the user who last modified the Item.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e67 ">
              <p style="margin-bottom:0;">LastModifiedDate</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e73 ">
              <p style="margin-bottom:0;">Last Modified Date</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e79 ">
              <p style="margin-bottom:0;">Salesforce</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e85 ">
              <p style="margin-bottom:0;">Date when the Item was last modified.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e67 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e73 ">
              <p style="margin-bottom:0;">InventoryItemDecompositionRelationship Name</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e79 ">
              <p style="margin-bottom:0;">Salesforce, OM</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e85 ">
              <p style="margin-bottom:0;">The name of the relationship is a generated string with the format
                [Id].[lineItemNo]. For example: a6P260000004jYAEAY.0001</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e67 ">
              <p style="margin-bottom:0;">OwnerId</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e73 ">
              <p style="margin-bottom:0;">Owner ID</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e79 ">&nbsp;</td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e85 ">
              <p style="margin-bottom:0;">User that owns the Item. This can often be the same as the user that
                created the item. Suggested implementation: set to the same value as
                CreatedById.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e67 ">
              <p style="margin-bottom:0;">SystemModstamp</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e73 ">
              <p style="margin-bottom:0;">System Modstamp</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e79 ">
              <p style="margin-bottom:0;">Salesforce</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e85 ">
              <p style="margin-bottom:0;">Salesforce field for querying and reporting.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e67 ">
              <p style="margin-bottom:0;">vlocity_cmt__DestinationInventoryItemId__c</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e73 ">
              <p style="margin-bottom:0;">Destination Inventory Item</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e79 ">
              <p style="margin-bottom:0;">OM</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e85 ">
              <p style="margin-bottom:0;">ID of the Inventory Item as a destination in the decomposition
                rule.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e67 ">
              <p style="margin-bottom:0;">vlocity_cmt__SourceAssetId__c</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e73 ">
              <p style="margin-bottom:0;">Source Asset</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e79 ">
              <p style="margin-bottom:0;">OM</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e85 ">
              <p style="margin-bottom:0;">ID of the Asset that was the source in the decomposition rule.
                Mutually exclusive with vlocity_cmt__SourceInventoryItemId__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e67 ">
              <p style="margin-bottom:0;">vlocity_cmt__SourceInventoryItemId__c</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e73 ">
              <p style="margin-bottom:0;">Source Inventory Item</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e79 ">
              <p style="margin-bottom:0;">OM</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e85 ">
              <p style="margin-bottom:0;">ID of the Inventory Item that was the source for the decomposition
                rule. Mutually exclusive with vlocity_cmt__SourceAssetId__c</p>
            </td>

          </tr>
        </tbody>
      </table>

The Inventory Items are objects found in the vlocity\_cmt\_\_InventoryItem\_\_c table. The table describes the fields for one Inventory Item:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50781e437">
              <p style="margin-bottom:0;">Field API Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50781e443">
              <p style="margin-bottom:0;">Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50781e449">
              <p style="margin-bottom:0;">Relates To</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50781e455">
              <p style="margin-bottom:0;">Value Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">CreatedById</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">
              <p style="margin-bottom:0;">Created By ID</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">Salesforce</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">ID of the user who created the Item. Useful for queries and
                reporting.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">CreatedDate</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">
              <p style="margin-bottom:0;">Created Date</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">Salesforce</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">Date when the Item was created. Useful for queries and
                reporting.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">Id</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">
              <p style="margin-bottom:0;">Record ID</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">Salesforce</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">Salesforce ID of the Item. Starts with a6b</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">IsDeleted</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">
              <p style="margin-bottom:0;">Deleted</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">Salesforce</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">Identifies whether the item was deleted. Suggested implementation:
                set to false</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">LastModifiedById</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">
              <p style="margin-bottom:0;">Last Modified By ID</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">Salesforce</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">ID of the user who last modified the Item.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">LastModifiedDate</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">
              <p style="margin-bottom:0;">Last Modified Date</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">Salesforce</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">Date when the Item was last modified.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">LastReferencedDate</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">&nbsp;</td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">Salesforce</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">Date when the item was last referenced.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">LastViewedDate</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">&nbsp;</td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">Salesforce</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">Date when the Item was last viewed.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">&nbsp;</td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">Salesforce, OM</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">Name of the item. This is required by OM. The name is generated by
                OM code and is a string with a pattern of [Id].[lineItemNo]. For example:
                a6P260000004jYAEAY.0001</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">OwnerId</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">&nbsp;</td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">Salesforce</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">User that owns the Item. This can often be the same as the user that
                created the item. Suggested implementation: set to the same value as
                CreatedById.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">RecordTypeId</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">&nbsp;</td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">Salesforce</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">ID of the Item record type. Suggested implementation: leave
                blank.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">SystemModstamp</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">&nbsp;</td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">Salesforce</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">Salesforce field for querying and reporting</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">vlocity_cmt__AccountId__c</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">OM</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">ID of the account that owns the item. Set to the same ID used for
                the assets.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">vlocity_cmt__Address__c</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">
              <p style="margin-bottom:0;">Address</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">OM</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">The address where the Item is deployed. Suggested implementation:
                leave blank.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">vlocity_cmt__BillingAccountId__c</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">
              <p style="margin-bottom:0;">BillingAccountId</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">OM</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">ID of the billing account used for the item. Set to the billing
                account used for the assets.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">vlocity_cmt__JSONAttribute__c</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">
              <p style="margin-bottom:0;">JSONAttribute</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">OM</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">Holds the item attributes in JSON format. The JSON structure follows
                the same rules/format as the same field defined for Assets. It is
                advisable to set the “value” property of the attributeRunTimeInfo section
                of each attribute.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">vlocity_cmt__LineNumber__c</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">
              <p style="margin-bottom:0;">Line Number</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">OM</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">vlocity_cmt__PremiseId__c</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">
              <p style="margin-bottom:0;">Installed Premise</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">OM</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">ID of the premise where the item was installed/deployed. If not
                used, leave blank.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">vlocity_cmt__ProductId__c</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">OM</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">ID of the product, such as a technical specification, that defines
                the Item.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">vlocity_cmt__QualificationExpirationDate__c</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">
              <p style="margin-bottom:0;">Qualification Expiration Date</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">OM</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">Used for service qualification. If not used, leave
                blank.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">vlocity_cmt__SerialNumber__c</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">
              <p style="margin-bottom:0;">Serial Number</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">OM</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">Serial number of the Item. If not used, leave blank.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">vlocity_cmt__ServiceAccountId__c</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">
              <p style="margin-bottom:0;">ServiceAcountId</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">OM</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">ID of the service account used for the Item.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e437 ">
              <p style="margin-bottom:0;">vlocity_cmt__ServicePointId__c</p>
            </td>

            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e443 ">
              <p style="margin-bottom:0;">Installed Service Point</p>
            </td>

            <td data-label="Relates To" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e449 ">
              <p style="margin-bottom:0;">OM</p>
            </td>

            <td data-label="Value Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50781e455 ">
              <p style="margin-bottom:0;">ID of the service point where the Item was installed/deployed. If
                not used, leave blank.</p>
            </td>

          </tr>
        </tbody>
      </table>