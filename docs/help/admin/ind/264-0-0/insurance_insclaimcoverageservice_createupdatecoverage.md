---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ed276f36cff45f86cd7953f4066fd2e7b40106e5a373769b0ebf2a7f9a575a2
title: InsClaimCoverageService:createUpdateCoverage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimcoverageservice_createupdatecoverage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimcoverageservice_createupdatecoverage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 498384031d4623be08f4a35e81986796eb08b4993c604f3d610fd56553ebbbae
description: Use this service to create a claim coverage or update an existing claim coverage.
products:
  - Insurance
release: "264"
---
# InsClaimCoverageService:createUpdateCoverage

Use this service to create a claim coverage or update an existing claim coverage.

`Class`: InsClaimCoverageService

`Method`: createUpdateCoverage

## How It Works

1. The following inputs, which can be passed as remote options, must be passed to the service for creating a claim coverage:
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important
    
    The user can’t create a claim coverage when an existing claim coverage has equal values for the following fields: claimId, claimantId, involvedId, insuredId, and assetCoverageId.
    
    - **claimId**
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
        
        Note
        
        Depending on the **claimID** input, the service creates either a Vlocity Claim Coverage (**ClaimCoverage\_\_c**) or a Salesforce Claim Coverage (**ClaimCoverage**). If the **claimID** is an ID of the **InsuranceClaim\_\_c** object, the Claim Coverage is Vlocity Claim Coverage, else the service creates a Salesforce Claim Coverage.
    - **claimCoverageId**
    - **claimantId**
    - **involvedId**
    - **insuredId**
    - **assetCoverageId**
    - **reserveAmount**
    - **reserveProcessingMode**
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    When updating an existing claim coverage, the only required inputs are **claimCoverageId** and **reserveAmount**. You can leave the other fields blank.
2. The service processes this information and creates a coverage if the **claimCoverageId** is blank. Otherwise, the service updates the existing claim coverage with the Id equal to **claimCoverageId**.
    
    The claim coverage reserve amount won’t be set if you set **reserveProcessingMode** to **ReserveWorksheet**.
    
    If you want to require the claim coverage reserve amount, you can set **reserveProcessingMode** as **CoverageReserve**.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111383e212">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111383e218">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d111383e212 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">claimId</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111383e218 ">
              <p>Required for new claim coverages.</p>
              <p>The Id of the claim on
                which you want to create the claim coverage.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="insurance_insclaimcoverageservice_createupdatecoverage__guid-ab64abf4-0149-4828-b484-2c5d12b7e916"><a name="insurance_insclaimcoverageservice_createupdatecoverage__guid-ab64abf4-0149-4828-b484-2c5d12b7e916"><!-- --></a><span class="slds-text-title_caps">Note</span>
                    <p>Depending on the <strong class="uicontrol">claimID</strong> input, the service
                      creates either a Vlocity Claim Coverage
                      (<strong class="uicontrol">ClaimCoverage__c</strong>) or a Salesforce Claim Coverage
                      (<strong class="uicontrol">ClaimCoverage</strong>). If the
                      <strong class="uicontrol">claimID</strong> is an ID of the
                      <strong class="uicontrol">InsuranceClaim__c</strong> object, the Claim Coverage is
                      Vlocity Claim Coverage, else the service creates a Salesforce Claim
                      Coverage.
                    </p>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d111383e212 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">claimCoverageId</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111383e218 ">
              <p>Required for the update of an existing claim
                coverage.</p>
              <p>The Id of existing claim coverage. If blank, the
                service creates a claim coverage. Otherwise, the service updates the
                existing claim coverage.</p>
              <p>For Vlocity Data Model, the
                claimCoverageId is
                <strong class="uicontrol">ClaimCoverage__c.Id</strong>.
              </p>
              <p style="margin-bottom:0;">For Salesforce Data
                Model, the claimCoverage Id is
                <strong class="uicontrol">ClaimCoverage.Id</strong>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d111383e212 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">claimantId</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111383e218 ">
              <p>Required for new claim coverages.</p>
              <p>The Id of an existing
                claimant. The claimant must be related to the claim indicated in the
                claimId.</p>
              <p>For Vlocity Data Model, the claimantId is
                <strong class="uicontrol">InsuranceClaimPartyRelationship__c.Id</strong>.
              </p>
              <p style="margin-bottom:0;">For
                Salesforce Data Model, the claimantId is
                <strong class="uicontrol">ClaimParticipant.Id</strong>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d111383e212 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">involvedId</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111383e218 ">
              <p>Required for new claim coverages.</p>
              <p>The Id of an existing
                involved property or involved person. For Salesforce Data Model, it’s the
                Id of an existing claim item related to the claim.</p>
              <p>For Vlocity
                Data Model, the involvedId is
                <strong class="uicontrol">InsuranceClaimInvolvedProperty__c.Id</strong>/<strong class="uicontrol">InsuranceClaimInvolvedInjury__c.Id</strong>.
              </p>
              <p style="margin-bottom:0;">For
                Salesforce Data Model, the involvedId is
                <strong class="uicontrol">ClaimItem.Id</strong>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d111383e212 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">insuredId</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111383e218 ">
              <p>Required for new claim coverages.</p>
              <p>The Id of an existing
                policyholder/insured item held product relationship. For Salesforce Data
                Model, it’s the Id of an existing Policy Asset.</p>
              <p>For Vlocity
                Data Model, the insuredId is <strong class="uicontrol">AssetInsuredItem__c.Id</strong>
                or <strong class="uicontrol">AssetPartyRelationship__c.Id</strong>.</p>
              <p style="margin-bottom:0;">For
                Salesforce Data Model, the insuredId is
                <strong class="uicontrol">InsurancePolicyAsset.Id</strong>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d111383e212 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">assetCoverageId</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111383e218 ">
              <p>Required for new claim coverages.</p>
              <p>The Id of a policy
                coverage related to the claim's policy.</p>
              <p>For Vlocity Data
                Model, the assetCoverageId is
                <strong class="uicontrol">AssetCoverage__c.Id</strong>.
              </p>
              <p style="margin-bottom:0;">For Salesforce Data
                Model, the assetCoverageId is
                <strong class="uicontrol">InsurancePolicyCoverage.Id</strong>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d111383e212 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">reserveAmount</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111383e218 ">
              <p>Required for new claim coverages.</p>
              <p style="margin-bottom:0;">The reserve
                amount.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d111383e212 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">reserveProcessingMode</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111383e218 ">
              <p>Required for new claim coverages.</p>
              <p style="margin-bottom:0;">The reserve processing
                mode of the claim coverage. The values can be either
                <strong class="uicontrol">CoverageReserve</strong> or
                <strong class="uicontrol">ReserveWorksheet</strong>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the format of input JSON:

```
{
    "claimId": <Id>,
    "claimCoverageId": <Id>,
    "claimantId": <Id>,
    "involvedId": <Id>,
    "insuredId": <Id>,
    "assetCoverageId": <Id>,
    "reserveAmount": <Decimal>,
    "reserveProcessingMode": <String>
}
```

Here's the sample of input JSON.

```
{
    "claimId": "a4X3j0000001iTcEAI",
    "claimCoverageId": null,
    "claimantId": "a4U3j000000LjtQEAS",
    "involvedId": "a4S3j000000QXjTEAW",
    "insuredId": "a3v3j000000d5UsAAI",
    "assetCoverageId": "a3u3j00000Pvx5hAAB",
    "reserveAmount": 300,
    "reserveProcessingMode": "CoverageReserve"
}  
```

## Output JSON

Here's the format of output JSON:

```
{
      "claimCoverage": [
        {
          "reserveProcessingMode": <String>,
          "lossReserveAmount": <Decimal>,
          "name": <String>,
          "involvedName": <String>,
          "claimItemId": <Id>,
          "description": <String>,
          "claimParticipantName": <String>,
          "claimParticipantId": <Id>,
          "claimId": <Id>,
          "status": <String>,
          "insurancePolicyAssetId": <Id>,
          "insurancePolicyCoverageName": <String>,
          "insurancePolicyCoverageId": <Id>,
          "createdDate": <Date>
        }
      ],
      "claimCoverageId": <Id>,
      "errorCode": <String>,
      "error": <String>
}
```

Here's the sample of output JSON.

```
{
      "claimCoverage": [
        {
          "reserveProcessingMode": "CoverageReserve",
          "lossReserveAmount": 300,
          "name": "Jewelry",
          "involvedName": null,
          "claimItemId": "a4S3j000000QXjTEAW",
          "description": null,
          "claimParticipantName": null,
          "claimParticipantId": "a4U3j000000LjtQEAS",
          "claimId": "a4X3j0000001iTcEAI",
          "status": null,
          "insurancePolicyAssetId": "a3v3j000000d5UsAAI",
          "insurancePolicyCoverageName": null,
          "insurancePolicyCoverageId": "a3u3j00000Pvx5hAAB",
          "createdDate": null
        }
      ],
      "claimCoverageId": "a5G3j000000YEhDEAW",
      "errorCode": "INVOKE-200",
      "error": "OK"
}
```