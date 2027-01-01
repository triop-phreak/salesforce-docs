---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8abde443a3ab40f3239ac837458d242200db9570e314466adf21c0c6c11f1ac1
title: Configure Extended Asset Line Numbering for Large Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configuring_extended_asset_line_numbering.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configuring_extended_asset_line_numbering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1a8123640583ce78263fdee3530b2d5853b2a77afafcac4b78b35bdfedcd826
description: Enable the extended line numbering feature to support large-scale asset management. This enhancement increases ‌root asset capacity from 9,999 to 9,999,999, ensuring unique identifiers for high-volume accounts and preventing duplicate numbering during assetization.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Extended Asset Line Numbering for Large Accounts

Enable the extended line numbering feature to support large-scale asset management. This enhancement increases ‌root asset capacity from 9,999 to 9,999,999, ensuring unique identifiers for high-volume accounts and preventing duplicate numbering during assetization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d236848e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d236848e73 ">Set of permissions required Configuring Extended Asset Line
              Numbering: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d236848e73 ">CME Managed Package</td>

          </tr>
        </tbody>
      </table>

Before you begin, create the provided batch class and include the appropriate namespace where required. After the code is final, run the batch class to begin the process.

Ensure to fulfill these conditions while you execute the script:

- Set **UseAssetReferenceIdForParentAndRoot** to True.
- Set **ExtendedLineNumberModeEnabled** to True.
- The value of **AssetReferenceId\_\_c** is unique for each account.
- Run the script within the context of a single account.

```javascript
public with sharing class DedupAssetLineNumberBatchJob implements Database.Batchable<SObject>, Database.Stateful {
    private Set<String> usedRootLineNumbers = new Set<String>();
    private Integer highestNumericRootLineNumber = null;
    private Id accountId;
    public DedupAssetLineNumberBatchJob(Id accountId) {
        this.accountId = accountId;
    }
    public Database.QueryLocator start(Database.BatchableContext BC) {
        return Database.getQueryLocator([SELECT Id, AssetReferenceId__c,NumericRootLineNumber__c, LineNumber__c FROM Asset WHERE AccountId = :accountId AND LineNumber__c != null AND (NOT LineNumber__c LIKE '%.%') ORDER BY NumericRootLineNumber__c desc nulls last]);
    }

    public void execute(Database.BatchableContext BC, List<SObject> scope) {
        dedupAssetLineNumber(scope);
    }

    public void finish(Database.BatchableContext BC) {
    }

    private void dedupAssetLineNumber(List<SObject> scope) {
        List<Asset> rootAssetsWithDupilcateLineNumbers = new List<Asset>();
        for(SObject assetSO : scope) {
            Asset asset = (Asset)assetSO;
            String rootLineNumber = asset.LineNumber__c;
            Integer numericRootLineNumber = Integer.valueOf(asset.NumericRootLineNumber__c);
            
            //initialize the highestNumericRootLineNumber
            if(this.highestNumericRootLineNumber == null) {
                this.highestNumericRootLineNumber = numericRootLineNumber;
            }
            //collect the root assets with duplicate line numbers
            if(usedRootLineNumbers.contains(rootLineNumber)) {
                rootAssetsWithDupilcateLineNumbers.add(asset);
            }
            usedRootLineNumbers.add(rootLineNumber);

        }
        this.highestNumericRootLineNumber = renumberAssetsAndChildren(rootAssetsWithDupilcateLineNumbers, this.highestNumericRootLineNumber, usedRootLineNumbers);
    }
  
    private Integer renumberAssetsAndChildren(List<Asset> rootAssetsWithDupilcateLineNumbers, Integer highestNumericRootLineNumber, Set<String> usedRootLineNumbers) {
        
        Set<String> assetReferenceIds = new Set<String>();
        Map<String, String> rootAssetReferenceIdToNewRootLineNumber = new Map<String, String>();
        for(Asset asset : rootAssetsWithDupilcateLineNumbers) {
            assetReferenceIds.add(asset.AssetReferenceId__c);
            highestNumericRootLineNumber ++;
            String newRootLineNumber = padLeft(highestNumericRootLineNumber);
            usedRootLineNumbers.add(newRootLineNumber);
            rootAssetReferenceIdToNewRootLineNumber.put(asset.AssetReferenceId__c, newRootLineNumber);
        }
        List<Asset> assetsToRenumber = [SELECT AssetReferenceId__c, RootItemId__c , LineNumber__c FROM Asset WHERE RootItemId__c IN :assetReferenceIds ORDER BY LineNumber__c ASC];
        
        for(Asset assetToRenumber : assetsToRenumber) {
            String newRootLineNumber = rootAssetReferenceIdToNewRootLineNumber.get(assetToRenumber.RootItemId__c);
            if(assetToRenumber.LineNumber__c.contains('.')) {
                List<String> rootLineNumberSections = assetToRenumber.LineNumber__c.split('\\.');
                rootLineNumberSections[0] = newRootLineNumber;
                assetToRenumber.LineNumber__c = String.join(rootLineNumberSections, '.');
            }
            else {
                assetToRenumber.LineNumber__c = newRootLineNumber;
            }
        }
        update assetsToRenumber;
        return highestNumericRootLineNumber;
    }

    private String padLeft(Integer i) {
        String str = String.valueOf(i);
		while (str.length() < 7) {
			str = '0' + str;
		}
		return str;
    }  
}
```

Also find the Batch Invocation sample for reference:

```
//replace with account Id
Id accountID = 'someAcountId';
DedupAssetLineNumberBatchJob dedup = new DedupAssetLineNumberBatchJob(accountId);
//lower batchSize if governor limits are reached
Integer batchSize = 200;
Database.executeBAtch(dedup,batchSize);
```

The steps to enable the extended line numbering feature.

1. In Setup, find and select **Custom Settings**.
2. On the custom settings, locate the CPQ Configuration Setup and click **Manage**.
3. Find and select **ExtendedLineNumberModeEnabled** setting.
4. Select the checkbox to enable the seven-digit numbering format.
5. Save the changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note The system renumbers duplicates that use the highest line number for the specific account. It converts only the root portion to a seven-digit format to support extended line numbering such as 10000.0001 becomes 0010001.0001.

After you enable this setting, you can’t turn it off. This restriction ensures continuous data integrity for your asset records.

Post-Activation Steps

Verify API Integration: Check any external systems that parse line numbers. Make sure that they can process the new seven-digit format.

Test MACD Flows: Perform a "Change" or "Move" operation to verify that the system correctly converts extended asset numbers back to the four-digit format within the cart.

## Use Case Scenario

As an out-of-the-box behaviour the Industries CPQ assigns each asset a line number starting at 1 and incrementing sequentially. Once the counter exceeds 9,999 for a given Account, the system either fails to insert the next asset or assigns it a duplicate line number.The duplicate line numbers cause MACD operations to fail as the MACD logic uses the line number to identify the root of an asset bundle.

When ExtendedLineNumberModeEnabled is set to true alongside its companion setting UseAssetReferenceIdForParentAndRoot as true, the system switches to a longer, non-colliding line number format starting from the very first asset. Every asset on the Account retains a unique line number regardless of volume, supporting millions of assets under a single business Account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

This change is permanent and cannot be reversed.

Issue:

A B2B telecommunications provider manages a national retailer with 15,000 store locations, each carrying three subscriptions — roughly 45,000 root assets — all contracted under a single Account. As the asset count crosses 9,999, duplicate line numbers begin to appear, causing downstream operational failures.

Before enabling Extended Asset Line Numbering, evaluate whether assets can be split across regional child Accounts in an Account hierarchy. If each child Account stays below 9,999 root assets and downstream systems can roll up to the parent for consolidated views, no CPQ setting change is needed.

If the customer requires a single billing Account — for contractual or operational reasons — enable ExtendedLineNumberModeEnabled. This expands the root line number from four digits to seven digits, raising the per-Account ceiling to 9,999,999 root assets.

Solution:

All 45,000 root assets coexist on one Account with unique line numbers. New root assets use the seven-digit format immediately. Existing assets migrate progressively through normal checkout or MACD flows, preserving backward compatibility. Downstream MACD, billing, and reporting operations continue without interruption.

ExtendedLineNumberModeEnabled does not include these actions:

- - Asset-to-Order or Asset-to-Quote MACD performance, locking, or lookup skew.
    - How assets are attached to Accounts.
    - The foreign keys such as Asset.AccountId, Asset.vlocity\_cmt\_\_Billing AccountId\_\_c, or Asset.vlocity\_cmt\_\_ServiceAccountId\_\_c are unchanged in spite of being in the same rows having the same parents.
    - How the database locks Accounts.
    - How MACD orchestration runs.