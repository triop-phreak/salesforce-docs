---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7319dc41cf9e022acf76222a68f715afeda0b795209fa7b6f1a68d03042bcf9d
title: InsClaimService:createUpdateClaim
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimservicecreateupdateclaim_630113.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservicecreateupdateclaim_630113.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53f009e2021547e369594e8c3c5e43ab20ba2cf5580b496ad6590926731e0a43
description: Use this service to create or update a claim.
products:
  - Insurance
release: "264"
---
# InsClaimService:createUpdateClaim

Use this service to create or update a claim.

Class: `InsClaimService`

Method: `createUpdateClaim`

## How It Works

The Salesforce Claims product supports both the existing Vlocity object model (custom objects in managed package) and the new Salesforce object model (standard Salesforce objects). The Vlocity model supports the Asset → InsuranceClaim relationship between policies and claims. The Salesforce model supports the InsurancePolicy → Claim relationship between policies and claims.

1. Gets a pre-transformed JSON called by the `inputKey`. Then the service checks the `policyId` element in the input JSON to determine if the service creates a Vlocity or a Salesforce FSC claim:
    
    - If `policyId` belongs to an Asset record, the service creates Vlocity claim objects - `InsuranceClaim__c`, `InsuranceClaimInvolvedInjury__c`, `InsuranceClaimInvolvedProperty__c` and `InsuranceClaimPartyRelationship__c`.
    - If `policyId` belongs to an `InsurancePolicy` record, the service creates these Salesforce FSC claim objects: `Claim`, `ClaimItem`, and `ClaimParticipant`.
    - If `policyId` element isn’t available in the input JSON or its value is blank, the remote option `isAssetInsuranceClaim` is checked. If its value is `true`, the service creates Vlocity claim objects, else it creates FSC claim objects. In case `policyId` has no value and `isAssetInsuranceClaim` isn’t set, the default value of `isAssetInsuranceClaim` is `false`.
2. If no `claimId` is passed in, the service creates a claim object.
    
    If a `claimId` is passed in, the service updates the claim object.
3. If the `generateClaimNumber` or `uniqueIdGeneratorObjectSetting` or both options are set, the service uses them to create a `claimNumber` (**Name** field).
    
    As a best practice, assign a unique claim number to every claim. Use remote options to meet this recommendation, and make sure any custom workflows generate unique claimNumber values. If a unique value isn't configured, the system sets claim numbers for all claims to the same value.
4. Returns `claimId`, `policyHolderClaimantId` (or `policyholderClaimParticipantId` if it's an FSC claim), and the `involvedItems` node in the output JSON.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d324054e208">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d324054e214">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e208 ">
              <p style="margin-bottom:0;">
                <code>inputKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e214 ">
              <p>Required.</p>
              <p>Gets a list of pre-transformed JSON structures that contain information the service needs. Depending on the <code>policyId</code>, the <code>claimJson</code> uses either of the following claim object models:</p>
              <ul>
                <li>
                  <p>Salesforce FSC Claim Object Model</p>
                </li>

                <li>
                  <p>Vlocity Claim Object Model</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e208 ">
              <p style="margin-bottom:0;">
                <code>claimId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e214 ">
              <p>Optional.</p>
              <p>If the <code>claimId</code> is passed in, the service updates the claim.</p>
              <p style="margin-bottom:0;">If the <code>claimId</code> isn’t passed in, the service creates a claim.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e208 ">
              <p style="margin-bottom:0;">
                <code>generateClaimNumber</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e214 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">If <code>true</code>, the service uses the <code>UniqueIdGeneratorService</code> to generate a unique key and to set the <code>Name</code> field to that unique key.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e208 ">
              <p style="margin-bottom:0;">
                <code>uniqueIdGeneratorObjectSetting</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e214 ">
              <p>Optional.</p>
              <p>If <code>generateClaimNumber</code> is <code>true</code> and this parameter =<code>null</code>, the service finds the Vlocity UniqueId Generator setting with <code>Object Type</code> = <code>Claim</code>.</p>
              <p>If the service finds multiple settings, the service returns an error.</p>
              <p>If the service finds one setting, the service uses that setting.</p>
              <p style="margin-bottom:0;">If <code>generateClaimNumber</code> is <code>true</code> and this parameter doesn’t = <code>null</code>, the service finds Vlocity UniqueId Generator Setting with <code>Name</code> = &lt; this parameter value &gt; and <code>Object Type</code> = <code>Claim</code>. It then uses that setting to generate the unique key.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e208 ">
              <p style="margin-bottom:0;">
                <code>isAssetInsuranceClaim</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e214 ">
              <p>Optional.</p>
              <p>Determines if the service creates a Vlocity claim or a Salesforce FSC claim.</p>
              <ul>
                <li>
                  <p>If the value is <code>true</code>, the service creates Vlocity claim.</p>
                </li>

                <li>
                  <p>If the value is <code>false</code>, the service creates a Salesforce FSC claim.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON (Salesforce FSC Claim Object Model)

This model is applicable in either of the following two cases:

- The `policyID` in claimJson belongs to an InsuranceClaim object.
- The value of the `isAssetInsuranceClaim` remote option is `false`.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    The `isAssetInsuranceClaim` remote option is applied only when `policyId` isn't present in the input JSON, or when it has a blank value. Also, when `policyId` has no value and `isAssetInsuranceClaim` isn’t set, the default value of `isAssetInsuranceClaim` is `false`.

The service uses the `inputKey` to get a pre-transformed JSON to use as input. This service can also take the insured item spec from the product directly and create an insured party or property.

In this example, `inputKey` = `claimJson`.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d324054e521">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d324054e527">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d324054e521 d324054e527 ">
              <p style="margin-bottom:0;"><code>inputKey</code> = <code>claimJson</code> </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e521 ">
              <p style="margin-bottom:0;">
                <code>claimJSON</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e527 ">
              <p>The input elements within the JSON structure:</p>
              <ul>
                <li>
                  <p><code>policyholderInsurancePolicyParticipantId</code>: The ID of the policyholder's insurance participant.</p>
                </li>

                <li>
                  <p><code>policyholderClaimParticipantRole</code>: A list of the roles of the policyholder's claim participant. Insert a semicolon delimiter between each value.</p>
                  <p id="insurance_insclaimservicecreateupdateclaim_630113__uuid-6757e469-4c73-00ee-853a-f54143d61cf9_para-idm3303306162595988"><a name="insurance_insclaimservicecreateupdateclaim_630113__uuid-6757e469-4c73-00ee-853a-f54143d61cf9_para-idm3303306162595988"><!-- --></a>Example: <code>"Insured;Claimant"</code> </p>
                </li>

                <li>
                  <p>lossDate: Required when claim is configured with time sensitive attribute class such as Rolling and Calendar Year. If no date provided, then Policy Terms with duration type Rolling and Calendar Year aren't created. </p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e521 ">
              <p style="margin-bottom:0;"><code>claimPropertyItems</code> or <code>claimPartyItems</code> </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e527 ">
              <p>The list of property and injury inputs. This input parameter is a part of <code>claimJSON</code>.</p>
              <ul>
                <li>
                  <p><code>insurancePolicyParticipantId</code>: The ID of the policy participant who's either injured or has suffered a property loss. If you provide this ID, the service uses the appropriate <code>ContactId</code> and <code>AccountId</code> from the <code>InsurancePolicyParticipant</code> record. You can leave out <code>contactId</code> and <code>accountId</code> if you provide <code>insurancePolicyParticipantId</code>.</p>
                </li>

                <li>
                  <p><code>contactId</code>: The ID of the contact who's either injured or has suffered a property loss. Provide <code>contactId</code> if the claimant doesn't have a policy participant ID. If you provide this ID, the service uses the appropriate <code>AccountId</code> from the Contact record. You can leave out <code>accountId</code> if you provide <code>contactId</code>.</p>
                </li>

                <li>
                  <p><code>accountId</code>: The ID of the Account. Provide <code>accountId</code> if the claimant doesn't have a Policy Participant ID and you don't provide <code>contactId</code>.</p>
                </li>

                <li>
                  <p><code>claimParticipantRoles</code>: A list of the roles of the policyholder's claim participant. Insert a semicolon delimiter between each value.</p>
                  <p id="insurance_insclaimservicecreateupdateclaim_630113__uuid-6757e469-4c73-00ee-853a-f54143d61cf9_para-idm3303306163503178"><a name="insurance_insclaimservicecreateupdateclaim_630113__uuid-6757e469-4c73-00ee-853a-f54143d61cf9_para-idm3303306163503178"><!-- --></a>Example: <code>"Insured;Claimant"</code> </p>
                </li>

                <li>
                  <p><code>insuredItemId</code>: This input accepts the ID of an InsurancePolicyAsset record.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e521 ">
              <p style="margin-bottom:0;">
                <code>additionalClaimParticipants</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e527 ">
              <p id="insurance_insclaimservicecreateupdateclaim_630113__uuid-6757e469-4c73-00ee-853a-f54143d61cf9_para-idm3303306044117148"><a name="insurance_insclaimservicecreateupdateclaim_630113__uuid-6757e469-4c73-00ee-853a-f54143d61cf9_para-idm3303306044117148"><!-- --></a>The list of additional claim participants. This input parameter is a part of <code>claimJSON</code>.</p>
              <p>Specify at least one of the ID fields: <code>insurancePolicyParticipantId</code>, <code>contactId,</code> or <code>accountId</code>.</p>
              <ul>
                <li>
                  <p><code>insurancePolicyParticipantId</code>: The ID of an additional participant on this claim. If you provide this ID, the service uses the appropriate <code>ContactId</code> and <code>AccountId</code> from the <code>InsurancePolicyParticipant</code> record. You can leave out <code>contactId</code> and <code>accountId</code> if you provide <code>insurancePolicyParticipantId</code>.</p>
                </li>

                <li id="insurance_insclaimservicecreateupdateclaim_630113__uuid-6757e469-4c73-00ee-853a-f54143d61cf9_listitem-idm3303306044948772"><a name="insurance_insclaimservicecreateupdateclaim_630113__uuid-6757e469-4c73-00ee-853a-f54143d61cf9_listitem-idm3303306044948772"><!-- --></a>
                  <p><code>contactId</code>: The ID of the Contact who's an additional participant on this claim. If you provide this ID but not <code>insurancePolicyParticipantId</code>, the service uses the appropriate <code>AccountId</code> from the Contact record. You can leave out <code>accountId</code> if you provide <code>contactId</code>.</p>
                </li>

                <li id="insurance_insclaimservicecreateupdateclaim_630113__uuid-6757e469-4c73-00ee-853a-f54143d61cf9_listitem-idm3303306046128094"><a name="insurance_insclaimservicecreateupdateclaim_630113__uuid-6757e469-4c73-00ee-853a-f54143d61cf9_listitem-idm3303306046128094"><!-- --></a>
                  <p><code>accountId</code>: The ID of the Account.</p>
                </li>

                <li id="insurance_insclaimservicecreateupdateclaim_630113__uuid-6757e469-4c73-00ee-853a-f54143d61cf9_listitem-idm3303306046238218"><a name="insurance_insclaimservicecreateupdateclaim_630113__uuid-6757e469-4c73-00ee-853a-f54143d61cf9_listitem-idm3303306046238218"><!-- --></a>
                  <p><code>claimParticipantRoles</code>: A list of the claim participant's roles. Insert a semicolon delimiter between each value.</p>
                  <p>Example: <code>"Claimant;Payee;Witness"</code> </p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Here's an example of the input JSON for a Salesforce FSC claim:

```
{ 
 "claimJson": {
  "claimAttributes": {
     "amountDeductible": "500.00"
  },
  "claimPropertyItems": { 
   "autoClaimInvolvedVehicle": [ 
     {
      "claimParticipantRoles": "First Party Claimant; Insured",          
      "insurancePolicyParticipantId": "0ao5w0000000Cl7AAE",          
      "contactId": null,          
      "accountId": null,
      "insuredItemId": "0YW5w0000000HLKGA2",          
      "additionalFields": {},          
      "productCode": "autoClaimInvolvedVehicle",           
      "avMake": "Jeep",           
      "avModel": "Wrangler",          
      "avLicNum": "49J9384",           
      "avLicState": "CA",          
      "avYear": "2019",           
      "avColor": "Red",          
      "claimInsuredProp": true,          
      "claimEstimate": null,          
      "claimPropertyLoc": null,          
      "claimSeverity": null,          
      "claimDamage": "Front End Damage",          
      "claimDamageLoc": null,          
      "claimDrivable": false
     },        
      {          
       "claimParticipantRoles": "Third Party Claimant",          
       "insurancePolicyParticipantId": null,          
       "contactId": "0ao5w0000000J47AX5",          
       "accountId": null,          
       "insuredItemId": null,          
       "additionalFields": {},          
       "productCode": "autoClaimInvolvedVehicle",
       "avMake": "Audi",          
       "avModel": "A5",          
       "avLicNum": "48H03949",          
       "avLicState": "WA",          
       "avYear": "2015",          
       "avColor": "Blue",          
       "claimInsuredProp": false,          
       "claimEstimate": null,          
       "claimPropertyLoc": null,           
       "claimSeverity": null,          
       "claimDamage": "Rear End Damage",          
       "claimDamageLoc": null,          
       "claimDrivable": false
      }      
     ]    
    },    
    "claimPartyItems": {      
    "claimInjuredPerson": [        
    {          
     "claimParticipantRoles": "Third Party Claimant",          
     "contactId": "0ao5w0000000J47AX5",          
     "accountId": null,          
     "insurancePolicyParticipantId": null,          
     "additionalFields": {},          
     "productCode": "claimParticipantPerson",          
     "injDescription": "Whiplash"        
    }      
   ],    
    "additionalClaimParticipants": [
     {
      "Id": null,
      "insurancePolicyParticipantId":  null,
      "contactId": null,
      "accountId": "0015g00000H480EAAR",
      "claimParticipantRoles": "Witness", 
      "additionalFields": {}
     }
    ]
   },
  "additionalFields": {},    
  "policyholderClaimParticipantRole": "Insured",    
  "policyholderInsurancePolicyParticipantId": "0ao5w0000000Cl7AAE",    
  "policyId": "0YT5w0000000ieyGAA",    
  "lossDate": "2021-03-29T16:00:00.000Z",    
  "productCode": "autoClaimProduct"  
 } 
} 
```

## Output JSON

Here's an example of an output JSON for a Salesforce FSC claim:

```
{  
 "CreateUpdateClaimRemoteAction": {    
  "involvedItems": [      
    {       
     "insuredItemId": "0YW5w0000000HLKGA2",     
     "claimItemId": "0dq5w0000008PrNAAU",    
     "accountId": "0035w000034fL4YAK",    
     "contactId": "0035w000039cfL2AAI",   
     "insurancePolicyParticipantId": "0ao5w0000000Cl7AAE",      
     "claimParticipantRoles": "First Party Claimant; Insured",   
     "claimParticipantId": "0aS5w00000007r3EAA"    
    },      
    {
     "insuredItemId": null,    
     "claimItemId": "0dq5w0000008PrNAAU",    
     "accountId": null,   
     "contactId": "0035w000039cfL2AAI",   
     "insurancePolicyParticipantId": "0ao5w0000000Cl7AAE",  
     "claimParticipantRoles": "Third Party Claimant", 
     "claimParticipantId": "0aS5w00000004K59dD"      
    }    
   ],
   "policyholderClaimParticipantId": "0ao5w0000000Cl7AAE",    
   "claimId": "0Zk5w0000000IOVCA2"  
  },
  "policyTermIds": [     
   "a6Q5w0000002x6oEAA", 
   "a6Q5w0000002x6pEAA", 
   "a6Q5w0000002x6qEAA", 
   "a6Q5w0000002x6rEAA", 
   "a6Q5w0000002x6sEAA", 
   "a6Q5w0000002x6tEAA"  
  ]
 }
```

## Input JSON (Vlocity Claim Object Model)

This model is applicable in either of the following two cases:

- The `policyID` in claimJson belongs to an Asset object.
- The value of the `isAssetInsuranceClaim` remote option is `true`.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    The `isAssetInsuranceClaim` remote option is applied only when `policyId` isn't present in the input JSON or when it has a blank value. Also, when `policyId` has no value and `isAssetInsuranceClaim` isn't set, the default value of `isAssetInsuranceClaim` is `false`.

The service uses the `inputKey` to get a pre-transformed JSON to use as input. This service can also take the insured item spec from the product directly and create an insured party or property.

In this example, `inputKey` = `claimJson`.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d324054e922">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d324054e928">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d324054e922 d324054e928 ">
              <p style="margin-bottom:0;"><code>inputKey</code> =
                <code>claimJson</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e922 ">
              <p style="margin-bottom:0;">
                <code>claimJSON</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e928 ">
              <p>The input elements within the JSON structure:</p>
              <ul>
                <li>
                  <p><code>policyHolderPartyId</code>: Party ID based on the ID of
                    Party object (<code>Party__c</code>).</p>
                </li>

                <li>
                  <p><code>policyHolderPartyName</code>: Party name based on the name
                    of Party object (<code>Party__c</code>). It must be the name of an
                    existing <code>Party__c</code> record.</p>
                </li>

                <li>
                  <p><code>policyHolderPartyRelationshipTypeId</code>: Relationship
                    type ID based on the ID of Vlocity Party Relationship Type object
                    (<code>PartyRelationshipType__c</code>).</p>
                </li>

                <li>
                  <p><code>policyHolderPartyRelationshipType</code>: Relationship type
                    name based on the name of Vlocity Party Relationship Type object
                    (<code>PartyRelationshipType__c)</code>. It must be the name of
                    existing&nbsp;<code>PartyRelationshipType__c</code> record.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e922 ">
              <p style="margin-bottom:0;"><code>claimPropertyItems</code> or <code>claimPartyItems</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d324054e928 ">
              <p>The list of property and injury inputs. This input parameter is a
                part of claimJSON.</p>
              <p>Property</p>
              <ul>
                <li>
                  <p>
                    <code>claimantPartyId</code>
                  </p>
                </li>

                <li>
                  <p>
                    <code>claimantPartyName</code>
                  </p>
                </li>

                <li>
                  <p>
                    <code>claimantPartyRelationshipTypeId</code>
                  </p>
                </li>

                <li>
                  <p>
                    <code>claimantPartyRelationshipTypeName</code>
                  </p>
                </li>

                <li>
                  <p>
                    <code>insuredItemId</code>
                  </p>
                </li>

              </ul>
              <p>Injury</p>
              <ul>
                <li>
                  <p>
                    <code>partyId</code>
                  </p>
                </li>

                <li>
                  <p>
                    <code>partyName</code>
                  </p>
                </li>

                <li>
                  <p>
                    <code>claimPartyRelationshipTypeId</code>
                  </p>
                </li>

                <li>
                  <p>
                    <code>claimPartyRelationshipTypeName</code>
                  </p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

For `claimantPartyRelationshipTypeID` and `claimantPartyRelationshipTypeName` you need only one of these two elements.

For `claimantPartyName` and `claimantPartyID` you need only one of these two elements.

You must have a package of one of each of these inputs that match.

If it's a new combination, it inserts a record. If it's not a new combo, it uses the existing record for the combo.

The output is a `claimantId` (not a `partyId`).

Here's the format of the input JSON for a Vlocity claim:

```
{
  "input": {
    "claimJson": {
      "claimAttributes": {
        "amountDeductible": <Decimal>
      },
      "claimPropertyItems": {
        "homeUnit": [
          {
            "Id": <Id>,
            "claimantPartyRelationshipTypeName": <String>,
            "claimantPartyRelationshipTypeId": <Id>,
            "claimantPartyName": <String>,
            "claimantPartyId": <Id>,
            "insuredItemId": <Id>,
            "additionalFields": {},
            "productCode": <String>,
            "productName": <String>,
            "productId": <Id>
          }
        ],
  		"claimClaimantPerson": [
    		"additionalFields": {
      		"Name": <String>
    		},
    		"productCode": <String>,
    		"persPhone": <String>,
    		"persLastName": <String>,
    		"persName": <String>,
    		"persFirstName": <String>,
    		"persEmail": <String>,
    		"claimInjury": <String>,
    		"claimPartyRelationshipTypeName": <String>,
			"claimPartyRelationshipTypeId": <Id>,
			"partyName": <String>
    		"partyId": <Id>
  		]
      },
      "additionalFields": {},
      "policyHolderPartyRelationshipType": <String>,
      "policyHolderPartyRelationshipTypeId": <Id>,
      "policyHolderPartyName": <String>,
      "policyHolderPartyId": <Id>,
      "policyId": <Id>,
      "policyNumber": <String>,
      "lossDate": <Date>,
      "productCode": "deluxeHomeowners",
      "productName": "Deluxe Homeowners",
      "productId": <Id>
    	}
	}
}
```

## Output JSON

Here's the format of the output JSON for a Vlocity claim:

```
{  
   "output": {
    "claimId": <String>,
    "policyHolderClaimantId": <Id>,
    "involvedItems": [
      {
        "insuredItemId": <Id>,
        "claimantPartyAccountName": <String>,
        "claimantPartyContactName": <String>,
        "claimantPartyId": <Id>,
        "claimantId": <Id>,
        "involvedItemId": <Id>
      },
      {
        "heldProductRelationshipId": <Id>,
        "claimantPartyAccountName": <String>,
        "claimantPartyContactName": <String>,
        "claimantPartyId": <Id>,
        "claimantId": <Id>,
        "involvedInjuryId": <Id>
      }
    ]
  }
}
```

## Sample Interface (Vlocity Claim Object Model)

```
{
  "input": {
    "claimJson": {
      "claimPropertyItems": {
        "claimVehicle": [
          {
            "insuredItemId": null,
            "claimantPartyId":null,
            "claimantPartyName":null,
            "claimantPartyRelationshipTypeId":null,
            "claimantPartyRelationshipTypeName":null,
            "additionalFields": {},
            "productCode": "claimVehicle",
            "productName": "Damaged Vehicle",
            "productId": "01t3i0000001cWAAAY",
            "autoBodyType": null,
            "autoColor": null,
            "autoLicNum": null,
            "autoLicState": null,
            "autoMake": null,
            "autoModel": null,
            "autoVIN": null,
            "autoYear": null,
            "claimDamage": null,
            "claimDamageLoc": null,
            "claimDrivable": false,
            "claimImage": null,
            "claimInsuredProp": false,
            "claimEstimate": null,
            "claimPropertyLoc": null,
            "claimSeverity": null
          }
        ]
      },
      "claimPartyItems": {
        "claimWitness": [
          {
            "heldProductRelationshipId": null,
            "partyId": null,
            "partyName": null,
            "claimPartyRelationshipTypeId":null,
            "claimPartyRelationshipTypeName":null,
            "additionalFields": {},
            "productCode": "claimWitness",
            "productName": "Witness",
            "productId": "01t3i0000001cWCAAY",
            "claimRel": null,
            "claimStatement": null,
            "claimTestify": false,
            "persPhone": null,
            "persSalutation": null,
            "persAddress": null,
            "persBirthdate": null,
            "persEmail": null,
            "persFirstName": null,
            "persLastName": null,
            "persMiddleName": null,
            "persName": null
          }
        ],
        "claimInjuredPerson": [
          {
            "heldProductRelationshipId": null,
            "partyId": null,
            "partyName": null,
            "claimPartyRelationshipTypeId":null,
            "claimPartyRelationshipTypeName":null,
            "additionalFields": {},
            "productCode": "claimInjuredPerson",
            "productName": "Injured Person",
            "productId": "01t3i0000001cWEAAY",
            "claimCarrier": null,
            "claimInjury": null,
            "claimPhysician": null,
            "claimPolicyNumber": null,
            "claimRel": null,
            "claimStatement": null,
            "claimTreatLoc": null,
            "claimInsuredProp": false,
            "claimEstimate": null,
            "claimSeverity": null,
            "persAddress": null,
            "persBirthdate": null,
            "persEmail": null,
            "persFirstName": null,
            "persLastName": null,
            "persMiddleName": null,
            "persName": null,
            "persPhone": null,
            "persSalutation": null,
            "claimantPartyRelationshipTypeId":null
          }
        ],
        "claimDriver": [
          {
            "heldProductRelationshipId": null,
            "partyId": null,
            "partyName": null,
            "claimPartyRelationshipTypeId":null,
            "claimPartyRelationshipTypeName":null,
            "additionalFields": {},
            "productCode": "claimDriver",
            "productName": "Driver",
            "productId": "01t3i0000001cWBAAY",
            "persAddress": null,
            "Birthdate": null,
            "persEmail": null,
            "First Name": null,
            "persIDJuris": null,
            "perIDNumber": null,
            "persIDType": null,
            "LastName": null,
            "MiddleName": null,
            "NAME": null,
            "persPhone": null,
            "persSalutation": null,
            "claimCarrier": null,
            "claimInjury": null,
            "claimInsured": false,
            "claimPhysician": null,
            "claimPolicyNumber": null,
            "claimRel": null,
            "claimStatement": null,
            "claimTestify": false,
            "claimTreatLoc": null
          }
        ]
      },
      "additionalFields": {},
      "policyHolderPartyId": null,
      "policyHolderPartyName": null,
      "policyHolderPartyRelationshipTypeId": null,
      "policyHolderPartyRelationshipType": null,
      "policyId": null,
      "policyNumber": null,
      "lossDate": null,
      "productCode": "claimPerilAutoCollision",
      "productName": "Auto Collision",
      "productId": null
    }
  }
}
```