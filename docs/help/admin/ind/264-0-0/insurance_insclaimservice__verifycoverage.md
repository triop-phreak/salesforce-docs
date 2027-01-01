---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee8a92c1e8bbdff46169fc835ed08ae789edb33b04824069dd69be1d7d7e7da3
title: InsClaimService:verifyCoverage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimservice__verifycoverage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice__verifycoverage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4a91557d739b8f77af8445936e4de6839e34755e852137f34f2685c0ccb7073
description: Use this service to verify valid insurance coverage for a policyholder who is filing a claim.
products:
  - Insurance
release: "264"
---
# InsClaimService:verifyCoverage

Use this service to verify valid insurance coverage for a policyholder who is filing a claim.

Class: `InsClaimService`

Method: `verifyCoverage`

## How It Works

1. Takes the `DateOfLoss` and the `PerilProductCode` as entered by the user.
2. Uses the `PolicyNumber` or the `PolicyHolder` and `InsuredItemName` to find the policy.
3. Compares the policy effective dates and coverage effective dates with the `DateOfLoss` to verify that the loss occurred while the policy and associated coverage were in effect. Coverage is valid when the date of loss is within the policy effective date and the coverage effective date.
4. Uses one of the following combinations of options to return different data. Returns `"Covered":true` and a list of coverages that the service found both on the peril product and on the policy.
    
    - `DateOfLoss` + `PolicyNumber/Policyholder`:
        
        Returns all root level coverages and all insured items with their coverages.
    - `DateOfLoss` + `PolicyNumber/Policyholder` + `insuredItemName` (insured):
        
        Returns all root level coverages + coverages for this `insuredItemName`
    - `DateOfLoss` + `PolicyNumber/Policyholder` \+ `PerilProductCode` + `insuredItemName` (3rd party):
        
        Returns the overlapping coverages which are associated both with `PerilProduct` and the root level policy.
    - `DateOfLoss` + `PolicyNumber/Policyholder` + `PerilProductCode`:
        
        Returns the overlapping coverages which are associated both with `PerilProduct` and the root level policy.
5. Returns `"Covered":false` if the loss is not covered. Also returns the `policyId`, `coverageIds`, and `insuredItemId` or `InsuredPartyId`.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129029e212">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129029e218">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d129029e212 ">
              <p style="margin-bottom:0;">
                <code>DateOfLoss</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129029e218 ">
              <p>
                <code>%LossDateTime%</code>
              </p>
              <p>or</p>
              <p>
                <code>“YYYY-MM-DD HH:MM:SS”</code>
              </p>
              <p>Required.</p>
              <p style="margin-bottom:0;">The date of the insurance policyholder's loss.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d129029e212 ">
              <p style="margin-bottom:0;">
                <code>PerilProductCode</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129029e218 ">
              <p>
                <code>%PerilCodes:ClaimProduct%</code>
              </p>
              <p style="margin-bottom:0;">The code associated with the peril that the policyholder reports as what happened.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d129029e212 ">
              <p style="margin-bottom:0;">
                <code>PolicyNumber</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129029e218 ">
              <p>
                <code>%PolicyNumber%</code>
              </p>
              <p>The policyholder's policy number.</p>
              <p style="margin-bottom:0;">If you don't enter a value for PolicyNumber, you must enter a value for <code>PolicyHolder</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d129029e212 ">
              <p style="margin-bottom:0;">
                <code>PolicyHolder</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129029e218 ">
              <p>
                <code>%PolicyHolder%</code>
              </p>
              <p>The <code>asset.account.name</code> value.</p>
              <p style="margin-bottom:0;">If you don't enter a value for PolicyHolder, you must enter a value for <code>PolicyNumber</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d129029e212 ">
              <p style="margin-bottom:0;">
                <code>InsuredItemName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129029e218 ">
              <p>
                <code>%InsuredItemName%</code>
              </p>
              <p style="margin-bottom:0;">This value can be the name of an insured item or an insured party on the policy. It can also be the name of a third party, such as an injured person or damaged property.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not use an input JSON.

## Output JSON

The service returns a `"Covered":true/false` value. If `"Covered":true`, the service also returns a list of coverages this policy covers for this peril. The insuredItem detail includes other policy information, such as `SerialNumber` (`PolicyNumber`).

If the InsuredItemName is that of an insured item or insured party in the policy, this service returns the coverages in the policy that apply to the named insured item or insured party. It also returns the `policyId`, `coverageIds`, and `insuredItemId` `orInsuredPartyId`.

The following example shows the fields available for policy holders:

```
{
  "result": {
    "covered": true,
    "Coverages": {
      "assetCoverageId": "a3n2E000005DQDVQA4",
      "AttributeSelectedValues": null,
      "PremiumAmount": null,
      "Name": "ABC Test Asset Coverage"
    },
    "policyHolderPartyId": "a0x2E00000BO3t3QAD",
    "policyHolderContactId": "0032E00002YrYj5QAF",
    "policyHolderAccountId": "0012E000022227nQAA",
    "policyId": "02i2E00000GGDGLQA5",
    "ProductCode": "SG-PPO-500-GC",
    "ProductName": "Vlocity SG - Medical Plan PPO 500",
    "AttributeSelectedValues": null,
    "SerialNumber": null,
    "Status": null
  },
  "error": "OK"
}
```

The following example shows the Coverages and Insured Items and all the fields returned for each:

```
{
  "result": [
    {
      "covered": true,
      "Coverages": [
        {
          "assetCoverageId": "a3n2E000001zrGuQAI",
          "ProductCode": "C001096001",
          "ProductName": "DENTAL PREMIUM",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "DENTAL PREMIUM"
        },
        {
          "assetCoverageId": "a3n2E000001zrGvQAI",
          "ProductCode": "C001066001",
          "ProductName": "Foreign Assistance",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1801.77,
          "Name": "Foreign Assistance"
        },
        {
          "assetCoverageId": "a3n2E000001zrGwQAI",
          "ProductCode": "C001067001",
          "ProductName": "CATASTROPHIC DISEASES",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1827.19,
          "Name": "CATASTROPHIC DISEASES"
        },
        {
          "assetCoverageId": "a3n2E000001zrGxQAI",
          "ProductCode": "C001001155",
          "ProductName": "PLENO",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "PLENO"
        }
      ],
      "InsuredItem": {
        "insuredItemId": "a3o2E000002ItQUQA0",
        "ProductCode": "HealthPerson",
        "ProductName": "HealthPerson",
        "figure": ""Primary"",
        "fullname": "anik singh",
        "age": 32
        "insuredHeldProductRelationshipId": null,
        "insuredPartyId": null,
        "insuredContactId": null,
        "insuredAccountId": null
      },
      "policyId": "02i2E00000GSc9TQAT",
      "ProductCode": "001001155",
      "ProductName": "ALFA HEALTH PLAN - PLENO",
      "DedSi": false,
      "SumIns": "600000",
      "Deductible01": "15000",
      "Coinsurance01": "0 - $65,000.00",
      "CHMQ01": "0",
      "Frequency01": "Anual",
      "SerialNumber": "001001155--2020-",
      "Status": "InForce"
    },
    {
      "covered": true,
      "Coverages": [
        {
          "assetCoverageId": "a3n2E000001zpOHQAY",
          "ProductCode": "C001096001",
          "ProductName": "DENTAL PREMIUM",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "DENTAL PREMIUM"
        },
        {
          "assetCoverageId": "a3n2E000001zpOIQAY",
          "ProductCode": "C001066001",
          "ProductName": "Foreign Assistance",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1801.77,
          "Name": "Foreign Assistance"
        },
        {
          "assetCoverageId": "a3n2E000001zpOJQAY",
          "ProductCode": "C001067001",
          "ProductName": "CATASTROPHIC DISEASES",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1827.19,
          "Name": "CATASTROPHIC DISEASES"
        },
        {
          "assetCoverageId": "a3n2E000001zpOKQAY",
          "ProductCode": "C001001155",
          "ProductName": "PLENO",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "PLENO"
        },
        {
          "assetCoverageId": "a3n2E000001zqwcQAA",
          "AttributeSelectedValues": null,
          "PremiumAmount": null,
          "Name": "Catastrophic disease"
        }
      ],
      "policyId": "02i2E00000GSc84QAD",
      "ProductCode": "001001155",
      "ProductName": "ALFA HEALTH PLAN - PLENO",
      "DedSi": false,
      "SumIns": "600000",
      "Deductible01": "15000",
      "Coinsurance01": "0 - $65,000.00",
      "CHMQ01": "0",
      "Frequency01": "Anual",
      "SerialNumber": "001001155--2020-",
      "Status": "InForce"
    },
    {
      "covered": true,
      "Coverages": [
        {
          "assetCoverageId": "a3n2E000001zrH4QAI",
          "ProductCode": "C001066001",
          "ProductName": "Foreign Assistance",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1801.77,
          "Name": "Foreign Assistance"
        },
        {
          "assetCoverageId": "a3n2E000001zrH5QAI",
          "ProductCode": "C001096001",
          "ProductName": "DENTAL PREMIUM",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "DENTAL PREMIUM"
        },
        {
          "assetCoverageId": "a3n2E000001zrH6QAI",
          "ProductCode": "C001001155",
          "ProductName": "PLENO",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "PLENO"
        },
        {
          "assetCoverageId": "a3n2E000001zrH7QAI",
          "ProductCode": "C001067001",
          "ProductName": "CATASTROPHIC DISEASES",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1827.19,
          "Name": "CATASTROPHIC DISEASES"
        }
      ],
      "InsuredItem": {
        "insuredAccountId": null,
        "insuredContactId": null,
        "insuredPartyId": null,
        "insuredheldProductRelationshipId": "a3p2E000001iaP1QAI",
        "ProductCode": "HealthPerson",
        "ProductName": "HealthPerson",
        "figure": ""Primary"",
        "fullname": "anik singh",
        "age": 32
      },
      "policyId": "02i2E00000GSc9dQAD",
      "ProductCode": "001001155",
      "ProductName": "ALFA HEALTH PLAN - PLENO",
      "DedSi": false,
      "SumIns": "600000",
      "Deductible01": "15000",
      "Coinsurance01": "0 - $65,000.00",
      "CHMQ01": "0",
      "Frequency01": "Anual",
      "SerialNumber": "001001155--2020-",
      "Status": "InForce"
    },
    {
      "covered": true,
      "Coverages": [
        {
          "assetCoverageId": "a3n2E000001zrlfQAA",
          "ProductCode": "C001067001",
          "ProductName": "CATASTROPHIC DISEASES",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1827.19,
          "Name": "CATASTROPHIC DISEASES"
        },
        {
          "assetCoverageId": "a3n2E000001zrlgQAA",
          "ProductCode": "C001066001",
          "ProductName": "Foreign Assistance",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1801.77,
          "Name": "Foreign Assistance"
        },
        {
          "assetCoverageId": "a3n2E000001zrlhQAA",
          "ProductCode": "C001001155",
          "ProductName": "PLENO",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "PLENO"
        },
        {
          "assetCoverageId": "a3n2E000001zrliQAA",
          "ProductCode": "C001096001",
          "ProductName": "DENTAL PREMIUM",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "DENTAL PREMIUM"
        }
      ],
      "InsuredItem": {
        "insuredAccountId": null,
        "insuredContactId": null,
        "insuredPartyId": null,
        "insuredheldProductRelationshipId": "a3p2E000001iaXMQAY",
        "ProductCode": "HealthPerson",
        "ProductName": "HealthPerson",
        "figure": ""Primary"",
        "fullname": "anik singh",
        "age": 32
      },
      "policyId": "02i2E00000GSc9uQAD",
      "ProductCode": "001001155",
      "ProductName": "ALFA HEALTH PLAN - PLENO",
      "DedSi": false,
      "SumIns": "600000",
      "Deductible01": "15000",
      "Coinsurance01": "0 - $65,000.00",
      "CHMQ01": "0",
      "Frequency01": "Anual",
      "SerialNumber": "001001155--2020-",
      "Status": "InForce"
    },
    {
      "covered": true,
      "Coverages": [
        {
          "assetCoverageId": "a3n2E000001zrlpQAA",
          "ProductCode": "C001001155",
          "ProductName": "PLENO",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "PLENO"
        },
        {
          "assetCoverageId": "a3n2E000001zrlqQAA",
          "ProductCode": "C001067001",
          "ProductName": "CATASTROPHIC DISEASES",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1827.19,
          "Name": "CATASTROPHIC DISEASES"
        },
        {
          "assetCoverageId": "a3n2E000001zrlrQAA",
          "ProductCode": "C001096001",
          "ProductName": "DENTAL PREMIUM",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "DENTAL PREMIUM"
        },
        {
          "assetCoverageId": "a3n2E000001zrlsQAA",
          "ProductCode": "C001066001",
          "ProductName": "Foreign Assistance",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1801.77,
          "Name": "Foreign Assistance"
        }
      ],
      "InsuredItem": {
        "insuredAccountId": null,
        "insuredContactId": null,
        "insuredPartyId": null,
        "insuredheldProductRelationshipId": "a3p2E000001iaXRQAY",
        "ProductCode": "HealthPerson",
        "ProductName": "HealthPerson",
        "figure": ""Primary"",
        "fullname": "Neena Moore",
        "age": 34
      },
      "policyId": "02i2E00000GSc9zQAD",
      "ProductCode": "001001155",
      "ProductName": "ALFA HEALTH PLAN - PLENO",
      "DedSi": false,
      "SumIns": "600000",
      "Deductible01": "15000",
      "Coinsurance01": "0 - $65,000.00",
      "CHMQ01": "0",
      "Frequency01": "Anual",
      "SerialNumber": "001001155--2020-",
      "Status": "InForce"
    },
    {
      "covered": true,
      "Coverages": [
        {
          "assetCoverageId": "a3n2E000001ztQqQAI",
          "ProductCode": "C001096001",
          "ProductName": "DENTAL PREMIUM",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "DENTAL PREMIUM"
        },
        {
          "assetCoverageId": "a3n2E000001ztQrQAI",
          "ProductCode": "C001067001",
          "ProductName": "CATASTROPHIC DISEASES",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1827.19,
          "Name": "CATASTROPHIC DISEASES"
        },
        {
          "assetCoverageId": "a3n2E000001ztQsQAI",
          "ProductCode": "C001066001",
          "ProductName": "Foreign Assistance",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1801.77,
          "Name": "Foreign Assistance"
        },
        {
          "assetCoverageId": "a3n2E000001ztQtQAI",
          "ProductCode": "C001001155",
          "ProductName": "PLENO",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "PLENO"
        }
      ],
      "InsuredItem": {
        "insuredAccountId": null,
        "insuredContactId": null,
        "insuredPartyId": null,
        "insuredheldProductRelationshipId": "a3p2E000001ibO3QAI",
        "ProductCode": "HealthPerson",
        "ProductName": "HealthPerson",
        "figure": ""Primary"",
        "fullname": "anik singh",
        "age": 34
      },
      "policyId": "02i2E00000GScRDQA1",
      "ProductCode": "001001155",
      "ProductName": "ALFA HEALTH PLAN - PLENO",
      "DedSi": false,
      "SumIns": "600000",
      "Deductible01": "15000",
      "Coinsurance01": "0 - $65,000.00",
      "CHMQ01": "0",
      "Frequency01": "Anual",
      "SerialNumber": "001001155--2020-",
      "Status": "InForce"
    },
    {
      "covered": true,
      "Coverages": [
        {
          "assetCoverageId": "a3n2E000001ztQvQAI",
          "ProductCode": "C001096001",
          "ProductName": "DENTAL PREMIUM",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "DENTAL PREMIUM"
        },
        {
          "assetCoverageId": "a3n2E000001ztQwQAI",
          "ProductCode": "C001067001",
          "ProductName": "CATASTROPHIC DISEASES",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1827.19,
          "Name": "CATASTROPHIC DISEASES"
        },
        {
          "assetCoverageId": "a3n2E000001ztQxQAI",
          "ProductCode": "C001066001",
          "ProductName": "Foreign Assistance",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1801.77,
          "Name": "Foreign Assistance"
        },
        {
          "assetCoverageId": "a3n2E000001ztQyQAI",
          "ProductCode": "C001001155",
          "ProductName": "PLENO",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "PLENO"
        }
      ],
      "InsuredItem": {
        "insuredAccountId": null,
        "insuredContactId": null,
        "insuredPartyId": null,
        "insuredheldProductRelationshipId": "a3p2E000001ibO8QAI",
        "ProductCode": "HealthPerson",
        "ProductName": "HealthPerson",
        "figure": ""Primary"",
        "fullname": "anik singh",
        "age": 34
      },
      "policyId": "02i2E00000GScRIQA1",
      "ProductCode": "001001155",
      "ProductName": "ALFA HEALTH PLAN - PLENO",
      "DedSi": false,
      "SumIns": "600000",
      "Deductible01": "15000",
      "Coinsurance01": "0 - $65,000.00",
      "CHMQ01": "0",
      "Frequency01": "Anual",
      "SerialNumber": "001001155--2020-",
      "Status": "InForce"
    },
    {
      "covered": true,
      "Coverages": [
        {
          "assetCoverageId": "a3n2E000001ztZoQAI",
          "ProductCode": "C001096001",
          "ProductName": "DENTAL PREMIUM",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "DENTAL PREMIUM"
        },
        {
          "assetCoverageId": "a3n2E000001ztZpQAI",
          "ProductCode": "C001066001",
          "ProductName": "Foreign Assistance",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1801.77,
          "Name": "Foreign Assistance"
        },
        {
          "assetCoverageId": "a3n2E000001ztZqQAI",
          "ProductCode": "C001067001",
          "ProductName": "CATASTROPHIC DISEASES",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1827.19,
          "Name": "CATASTROPHIC DISEASES"
        },
        {
          "assetCoverageId": "a3n2E000001ztZrQAI",
          "ProductCode": "C001001155",
          "ProductName": "PLENO",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "PLENO"
        }
      ],
      "InsuredItem": {
        "insuredAccountId": "0012E00001q2cmBQAQ",
        "insuredContactId": null,
        "insuredPartyId": "a0x2E00000BrEXVQA3",
        "insuredheldProductRelationshipId": "a3p2E000001ibODQAY",
        "ProductCode": "HealthPerson",
        "ProductName": "HealthPerson",
        "age": 32,
        "figure": ""Primary"",
        "fullname": "Test4 Test4"
      },
      "policyId": "02i2E00000GScRXQA1",
      "ProductCode": "001001155",
      "ProductName": "ALFA HEALTH PLAN - PLENO",
      "DedSi": false,
      "SumIns": "600000",
      "Deductible01": "15000",
      "Coinsurance01": "0 - $65,000.00",
      "CHMQ01": "0",
      "Frequency01": "Anual",
      "SerialNumber": "001001155--2020-",
      "Status": "InForce"
    },
    {
      "covered": true,
      "Coverages": [
        {
          "assetCoverageId": "a3n2E000001ztZtQAI",
          "ProductCode": "C001096001",
          "ProductName": "DENTAL PREMIUM",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "DENTAL PREMIUM"
        },
        {
          "assetCoverageId": "a3n2E000001ztZuQAI",
          "ProductCode": "C001066001",
          "ProductName": "Foreign Assistance",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1801.77,
          "Name": "Foreign Assistance"
        },
        {
          "assetCoverageId": "a3n2E000001ztZvQAI",
          "ProductCode": "C001067001",
          "ProductName": "CATASTROPHIC DISEASES",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1827.19,
          "Name": "CATASTROPHIC DISEASES"
        },
        {
          "assetCoverageId": "a3n2E000001ztZwQAI",
          "ProductCode": "C001001155",
          "ProductName": "PLENO",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "PLENO"
        }
      ],
      "InsuredItem": {
        "insuredAccountId": "0012E00001q2cmBQAQ",
        "insuredContactId": null,
        "insuredPartyId": "a0x2E00000BrEXVQA3",
        "insuredheldProductRelationshipId": "a3p2E000001ibOIQAY",
        "ProductCode": "HealthPerson",
        "ProductName": "HealthPerson",
        "age": 32,
        "figure": ""Primary"",
        "fullname": "Test4 Test4"
      },
      "policyId": "02i2E00000GScRcQAL",
      "ProductCode": "001001155",
      "ProductName": "ALFA HEALTH PLAN - PLENO",
      "DedSi": false,
      "SumIns": "600000",
      "Deductible01": "15000",
      "Coinsurance01": "0 - $65,000.00",
      "CHMQ01": "0",
      "Frequency01": "Anual",
      "SerialNumber": "001001155--2020-",
      "Status": "InForce"
    },
    {
      "covered": true,
      "Coverages": [
        {
          "assetCoverageId": "a3n2E000001zuDqQAI",
          "ProductCode": "C001067001",
          "ProductName": "CATASTROPHIC DISEASES",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1827.19,
          "Name": "CATASTROPHIC DISEASES"
        },
        {
          "assetCoverageId": "a3n2E000001zuDrQAI",
          "ProductCode": "C001001155",
          "ProductName": "PLENO",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "PLENO"
        },
        {
          "assetCoverageId": "a3n2E000001zuDsQAI",
          "ProductCode": "C001066001",
          "ProductName": "Foreign Assistance",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1801.77,
          "Name": "Foreign Assistance"
        },
        {
          "assetCoverageId": "a3n2E000001zuDtQAI",
          "ProductCode": "C001096001",
          "ProductName": "DENTAL PREMIUM",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "DENTAL PREMIUM"
        }
      ],
      "InsuredItem": {
        "insuredAccountId": "0012E00001q2pauQAA",
        "insuredContactId": null,
        "insuredPartyId": "a0x2E00000BrQOSQA3",
        "insuredheldProductRelationshipId": "a3p2E000001ibZWQAY",
        "ProductCode": "HealthPerson",
        "ProductName": "HealthPerson",
        "age": 41,
        "figure": ""Primary"",
        "fullname": "mike moore"
      },
      "policyId": "02i2E00000GScTTQA1",
      "ProductCode": "001001155",
      "ProductName": "ALFA HEALTH PLAN - PLENO",
      "DedSi": false,
      "SumIns": "600000",
      "Deductible01": "15000",
      "Coinsurance01": "0 - $65,000.00",
      "CHMQ01": "0",
      "Frequency01": "Anual",
      "SerialNumber": "001001155--2020-",
      "Status": "InForce"
    },
    {
      "covered": true,
      "Coverages": [
        {
          "assetCoverageId": "a3n2E000001zuDvQAI",
          "ProductCode": "C001067001",
          "ProductName": "CATASTROPHIC DISEASES",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1827.19,
          "Name": "CATASTROPHIC DISEASES"
        },
        {
          "assetCoverageId": "a3n2E000001zuDwQAI",
          "ProductCode": "C001001155",
          "ProductName": "PLENO",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "PLENO"
        },
        {
          "assetCoverageId": "a3n2E000001zuDxQAI",
          "ProductCode": "C001066001",
          "ProductName": "Foreign Assistance",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1801.77,
          "Name": "Foreign Assistance"
        },
        {
          "assetCoverageId": "a3n2E000001zuDyQAI",
          "ProductCode": "C001096001",
          "ProductName": "DENTAL PREMIUM",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "DENTAL PREMIUM"
        }
      ],
      "InsuredItem": {
        "insuredAccountId": "0012E00001q2pauQAA",
        "insuredContactId": null,
        "insuredPartyId": "a0x2E00000BrQOSQA3",
        "insuredheldProductRelationshipId": "a3p2E000001ibZbQAI",
        "ProductCode": "HealthPerson",
        "ProductName": "HealthPerson",
        "age": 41,
        "figure": ""Primary"",
        "fullname": "mike moore"
      },
      "policyId": "02i2E00000GScTYQA1",
      "ProductCode": "001001155",
      "ProductName": "ALFA HEALTH PLAN - PLENO",
      "DedSi": false,
      "SumIns": "600000",
      "Deductible01": "15000",
      "Coinsurance01": "0 - $65,000.00",
      "CHMQ01": "0",
      "Frequency01": "Anual",
      "SerialNumber": "001001155--2020-",
      "Status": "InForce"
    },
    {
      "covered": true,
      "Coverages": [
        {
          "assetCoverageId": "a3n2E000001zuE0QAI",
          "ProductCode": "C001067001",
          "ProductName": "CATASTROPHIC DISEASES",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1827.19,
          "Name": "CATASTROPHIC DISEASES"
        },
        {
          "assetCoverageId": "a3n2E000001zuE1QAI",
          "ProductCode": "C001001155",
          "ProductName": "PLENO",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "PLENO"
        },
        {
          "assetCoverageId": "a3n2E000001zuE2QAI",
          "ProductCode": "C001066001",
          "ProductName": "Foreign Assistance",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1801.77,
          "Name": "Foreign Assistance"
        },
        {
          "assetCoverageId": "a3n2E000001zuE3QAI",
          "ProductCode": "C001096001",
          "ProductName": "DENTAL PREMIUM",
          "AttributeSelectedValues": null,
          "PremiumAmount": 1350.53,
          "Name": "DENTAL PREMIUM"
        }
      ],
      "policyId": "02i2E00000GScTdQAL",
      "ProductCode": "001001155",
      "ProductName": "ALFA HEALTH PLAN - PLENO",
      "DedSi": false,
      "SumIns": "600000",
      "Deductible01": "15000",
      "Coinsurance01": "0 - $65,000.00",
      "CHMQ01": "0",
      "Frequency01": "Anual",
      "SerialNumber": "001001155--2020-",
      "Status": "InForce"
    }
  ],
  "error": "OK"
}
```

## Examples

The service is typically used in claims flows to verify that a policyholder has valid coverage before a claim is created.