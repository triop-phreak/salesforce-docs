---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02bcf043bc3c3d6a7ea05bfdcb7b75aed5bec6f702fd948ffa77d6dccc0fe437
title: InsCensusServiceStd:findAccounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservicestdfindaccounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestdfindaccounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35228757c70544794a991ddfdd1bbfd34764cb56ef505e0ee6de22f221c0bfb0
description: Search for existing person accounts by first name, last name, and email, or by a search key and group account.
products:
  - Insurance
release: "264"
---
# InsCensusServiceStd:findAccounts

Search for existing person accounts by first name, last name, and email, or by a search key and group account.

Class: `InsCensusServiceStd`

Method: `findAccounts`

## How It Works

1. If a service request payload contains an array of members with first name, last name, email address and a group account:
    
    1. The service queries the Account entity and retrieves all person accounts with matching first name and/or last name and/or email address and account.
    2. All matched person account Id, first name, last name and email are added to the 'accounts' node list in the response.
2. If a service request payload contains a searchKey and a group account:
    
    1. If the given search key contains one word, the service queries the Account entity and retrieves all person accounts with partial/exact matching names and account. Partial match is supported for names starting with the given search word.
    2. If the given search key contains more than one word:
        
        1. The service considers only the first two words (separated by a space) for Account search and ignores the rest of the words in the search key.
        2. The service queries the Account entity and retrieves all person accounts with either (first name starts with first word and last name starts with second word of the search key) or (first name starts with second word and last name starts with first word of the search key) and account.
    3. All matched person accounts Id, first name, last name and email are added to the 'accounts' node list in the response.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43868e123">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43868e126">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e123 ">
              <code>accountId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e126 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">GroupAccountId of person accounts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e123 ">
              <code>searchKey</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e126 ">
              <p>Required if not using members.</p>
              <p style="margin-bottom:0;">One or more words used to search person account with account name containing search key words.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e123 ">
              <code>members</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e126 ">
              <p>Required if not using searchKey.</p>
              <p style="margin-bottom:0;">List of members to search accounts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e123 ">
              <strong>member node</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e126 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e123 ">
              <code>members.FirstName</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e126 ">first name</td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e123 ">
              <code>members.LastName</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e126 ">last name</td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e123 ">
              <code>members.PersonEmail</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e126 ">email</td>

          </tr>
        </tbody>
      </table>

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43868e245">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43868e248">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e245 ">
              <code>accountId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e248 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">GroupAccountId of contacts </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e245 ">
              <code>searchKey</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e248 ">
              <p>Required if not using members. </p>
              <p style="margin-bottom:0;">One or more words used to search person accounts with contact name containing search key words.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e245 ">
              <code>members</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e248 ">
              <p>Required if not using searchKey. </p>
              <p style="margin-bottom:0;">List of members to search person accounts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e245 ">
              <strong>member node</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e248 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e245 ">
              <code>FirstName</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e248 ">first name</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e245 ">
              <code>LastName</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e248 ">last name</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e245 ">
              <code>PersonEmail</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43868e248 ">email</td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the sample input JSON:

```json
{  
    "accounts":[
                    {
                        "Id":"001B000001QZObgIAH",
                        "FirstName":"Christine",
                        "LastName":"Boon",
                        "PersonEmail":"cBoon@test.com"
                    },
                    {
                        "Id":"001B000001QZObgIAJ",
                        "FirstName":"David",
                        "LastName":"Boon",
                        "PersonEmail":"cBoon@test.com"
                    }            
               ] }
```

## Output JSON

Here's the sample output JSON:

```json

{  
 
   "accounts":[
                    {
                        "FirstName":"Christine",
                        "LastName":"Boon",
                        "PersonEmail":"cBoon@test.com",
                        "Id":"001B000001QZObgIAJ"
                    },
                    {
                        "FirstName":"Christine",
                        "LastName":"Boon",
                        "Email":"cBoon@test.com",
                        "PersonEmail":"001B000001QZObgIAR"
                    },
                    ...
    ] }
```