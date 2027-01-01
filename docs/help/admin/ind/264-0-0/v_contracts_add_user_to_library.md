---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0435e0f44e7b4a805a274421519d79f65e18b13d6232364c2f35a7e1fbc6ffa6
title: Save Generated Documents to a Default Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_add_user_to_library.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_user_to_library.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b1160186caf12b44b840f7dde2c78d03eb57883ab59d31d9499bfed769c7324
description: Create a trigger to save all generated documents to the Vlocity Document Template Library and provide library access to a user.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Save Generated Documents to a Default Library

Create a trigger to save all generated documents to the Vlocity Document Template Library and provide library access to a user.

| REQUIRED EDITIONS AND USER PERMISSIONS |
| --- |
| Available in: Lightning Experience |
| Available with Vlocity Contract Lifecycle Management: Enterprise, Performance, and Unlimited editions. |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23964e70">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23964e73">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d23964e70 ">To provide users access to the Vlocity Document Template Library.</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d23964e73 ">
              <p>ContractMgmtInd HINS Admin User</p>
              <p>OR</p>
              <p style="margin-bottom:0;">ContractMgmtInd CME Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create a trigger to save generated documents to the Vlocity Document Template Library.
    
    Users who have access to the library can view all the generated documents.
    
    1. In your Salesforce org, from Setup, select **Object Manager.**
    2. Enter Document Element in the Quick Find box, then select **Contract Document Element**.
    3. Click **Triggers** | **New**.
    4. Paste the sample trigger.
        
        ```java
        trigger ContractDocumentCollection on vlocity_cmt__ContractDocumentCollection__c (after Insert) {
            Set<Id> contentVersionIdsInserted;
            if (Trigger.isInsert) {
                contentVersionIdsInserted = new Set<Id> ();
                for(SObject so: Trigger.new) {
                    vlocity_cmt__ContractDocumentCollection__c docCollection = (vlocity_cmt__ContractDocumentCollection__c)so;
                    if(docCollection.vlocity_cmt__ContentVersionId__c != null) {
                        contentVersionIdsInserted.add(docCollection.vlocity_cmt__ContentVersionId__c);
                    }
                }
                Id workspaceId = [ SELECT Id, Name FROM ContentWorkspace WHERE Name = 'Vlocity Document Template Library' LIMIT 1].Id;
                List<ContentDocumentLink> contentDocumentLinks = new List<ContentDocumentLink>();
                List<ContentVersion> contentVersions = [SELECT ContentDocumentId FROM ContentVersion where Id IN :contentVersionIdsInserted];
                for(ContentVersion contentVersion: contentVersions) {
                    ContentDocumentLink documentLink = new ContentDocumentLink(ContentDocumentId=contentVersion.ContentDocumentId, LinkedEntityId=workspaceId, ShareType='I', Visibility='AllUsers');
                    contentDocumentLinks.add(documentLink);
                }
                Insert contentDocumentLinks;
            }
        }
        ```
    5. Save your changes.
2. From the App Launcher, find and select **Files**.
3. Click **Libraries** | **Vlocity Document Template Library****Manage Members**.
4. For Add Members, select **People**.
5. Enter the name of the user in the search field.
6. For access, select **Viewer**, **Library Administrator**, or **Author**.
7. Click **Add**.