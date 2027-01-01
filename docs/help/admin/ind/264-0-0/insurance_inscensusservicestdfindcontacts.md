---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 229eebdf605c8d84c1083f7dfe60ede0ec1f169366a00692b16f297c3eb6df59
title: InsCensusServiceStd:findContacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservicestdfindcontacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestdfindcontacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02e0202592b9f969653dc126656caddb758f3b9463c73fb439f494d651eb6364
description: Search for existing contacts by first name, last name, and email, or by a search key and group account.
products:
  - Insurance
release: "264"
---
# InsCensusServiceStd:findContacts

Search for existing contacts by first name, last name, and email, or by a search key and group account.

Class: `InsCensusServiceStd`

Method: `findContacts`

## How It Works

1. If a service request payload contains an array of members with first name, last name, email address, and a group account:
    
    1. The service queries the Contact entity and retrieves all contacts with matching first name and/or last name and/or email address and account.
    2. All matched contacts Id, first name, last name and email are added to the 'contacts' node list in the response.
2. If a service request payload contains a searchKey and a group account:
    
    1. If the given search key contains one word, the service queries the Contact entity and retrieve all contacts with partial/exact matching names and account. Partial match is supported for names starting with the given search word.
    2. If the given searchkey contains more than one word:
        
        1. The service considers only the first two words (separated by a space) for the Contacts search and ignores the rest of the words in the search key.
        2. The service queries the Contact entity and retrieves all contacts with either (first name starts with first word and last name starts with second word of the search key) or (first name starts with second word and last name starts with first word of the search key) and account.
    3. All matched contacts Id, first name, last name and email are added to the 'contacts' node list in the response.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166833e123">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166833e126">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e123 ">
              <code>accountId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e126 ">
              <p>Required</p>
              <p style="margin-bottom:0;">GroupAccountId of contacts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e123 ">
              <code>searchKey</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e126 ">
              <p>Required if not using members.</p>
              <p style="margin-bottom:0;">One or more words used to search contacts with contact name containing search key words.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e123 ">
              <code>members</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e126 ">
              <p>Required if not using searchKey.</p>
              <p style="margin-bottom:0;">List of members to search for in contacts.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d166833e123 d166833e126 ">
              <strong>member node</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e123 ">
              <code>FirstName</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e126 ">first name</td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e123 ">
              <code>LastName</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e126 ">last name</td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e123 ">
              <code>Email</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e126 ">email</td>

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166833e242">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166833e245">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e242 ">
              <code>accountId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e245 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">GroupAccountId of contacts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e242 ">
              <code>searchKey</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e245 ">
              <p>Required if not using members.</p>
              <p style="margin-bottom:0;">One or more words used to search contacts with contact name containing search key words.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e242 ">
              <code>members</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e245 ">
              <p>Required if not using searchKey.</p>
              <p style="margin-bottom:0;">List of members to search for in contacts.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d166833e242 d166833e245 ">
              <strong>member node</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e242 ">
              <code>FirstName</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e245 ">first name</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e242 ">
              <code>LastName</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e245 ">last name</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e242 ">
              <code>Email</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166833e245 ">email</td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the sample input JSON:

```json
{  
    "contacts":[
                    {
                        "Id":"003B000000LEreFIAT",
                        "FirstName":"Christine",
                        "LastName":"Boon",
                        "Email":"cBoon@test.com"
                    },
                    {
                        "Id":"003B000000M07HDIAZ",
                        "FirstName":"David",
                        "LastName":"Boon",
                        "Email":"cBoon@test.com"
                    }            
               ] }
```

## Output JSON

Here's the sample output JSON:

```json
{  
 
   "contacts":[
                    {
                        "FirstName":"Christine",
                        "LastName":"Boon",
                        "Email":"cBoon@test.com",
                        "Id":"003B000000LEreFIAT"
                    },
                    {
                        "FirstName":"Christine",
                        "LastName":"Boon",
                        "Email":"cBoon@test.com",
                        "Id":"003B000000M07HDIAZ"
                    },
                    ...
    ] }
```