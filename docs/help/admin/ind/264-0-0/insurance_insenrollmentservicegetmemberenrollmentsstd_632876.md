---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92b29e66705ec19a694fcf16e4c0d5419699a9b05e8f0e16194253e66c9a6839
title: InsEnrollmentServiceStd:getMemberEnrollments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insenrollmentservicegetmemberenrollmentsstd_632876.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicegetmemberenrollmentsstd_632876.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8977d3dbf1709e2f57df6fe8927f427bad5dcec31aaa06310a131cf55e2b8a4
description: Use this service to retrieve current enrollments for a member. This service takes one or more census member Ids and returns enrolled plans for the member and associated dependents.
products:
  - Insurance
release: "264"
---
# InsEnrollmentServiceStd:getMemberEnrollments

Use this service to retrieve current enrollments for a member. This service takes one or more census member Ids and returns enrolled plans for the member and associated dependents.

Class: ​`InsEnrollmentServiceStd`​​ ​

Method: ​`getMemberEnrollments`​​

## How It Works

The Insurance Policy flow is applicable when the value of `​isFsc`​​ is true:

1. If no ​​`effectiveDate`​​ is provided in the input, the service uses the ​`contractId​​` parameter to retrieve the contract enrollment start date. See ​`effectiveDate`​​ and `​contractId`​​ parameters in the Remote Options section for more information.
2. Returns the policies as ​`InsurancePolicy`​​ records. For Insurance Policy, the service supports both the Person Accounts flow and the Non-Person Accounts flow explained as:
    
    1. ​​**Person Accounts Flow**​​
        
        This flow is applicable when census members are associated with person accounts.
        
        1. If ​​`groupAccountId`​​ is the input, the service uses ACR to retrieve the ​`personAccountIds`​ of the census members associated with the `​groupAccountId​​`. It returns all Insurance Policies where ​`nameInsuredId​` matches the given ​`personAccountIds`​ and `​effectiveDate`​​ matches the ​`effectiveDate​​` provided in the input.
        2. If ​​`censusMemberIds​​` is the input, the service retrieves the ​`GroupCensusMember`​​ records. See ​`censusMemberIds`​​ parameter in the Remote Options section for more information. If the ​`AccountId​​` field of the census members is populated, then we use these ​`personAccountIds`​ (`GroupCensusMember.AccountId`). It returns all Insurance Policies where ​`nameInsuredId​​` matches ​`personAccountIds​` and ​`effectiveDate`​​ matches the `​effectiveDate`​​ provided in the input.
    2. **Non-Person Accounts Flow**​​
        
        This flow is applicable when census members are associated with contacts. ​
        
        1. The service uses ​`accountId`​ to retrieve the `​InsurancePolicy`​​ object for the census members. It's a mandatory parameter for non-person accounts flow.
        2. If ​​`censusMemberIds​​` is provided in the input, the service retrieves the ​`GroupCensusMember​` records. If the ​`AccountId`​ field of the census members isn't populated, then the service retrieves the policies of the members using the ​`GroupCensusMember.ContactId`​​, ​`accountId​​`, and ​`effectiveDate`​​.
3. The service retrieves the parties and ​`InsurancePolicyParticipant`​ of the ​`InsurancePolicy`​​ records. ​`InsurancePolicyParticipant`​​ has records for both the primary members and their dependents.
4. If ​​`omitChildProducts`​​ field is ​false​​, then the service retrieves the coverages (​`InsurancePolicyCoverage`​​) of the policies and their corresponding product metadata. See ​`omitChildProducts`​​ parameter in Remote Options section for more information.
5. Each policy is then grouped by the primary member.

## Remote Options

The service uses either the ​`contractId`​ to get the `​effectiveDate`​ from ​`enrollmentStartDate`​ or it uses ​`effectiveDate​` directly, which takes precedence over `​contractId`​​ if both are used.​

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d226495e283">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d226495e289">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d226495e283 ">
              <p style="margin-bottom:0;">
                <code>censusMemberIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226495e289 ">
              <p style="margin-bottom:0;">List of primary census member ids.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d226495e283 ">
              <p style="margin-bottom:0;">
                <code>accountId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226495e289 ">
              <p style="margin-bottom:0;">The group Id this member belongs to.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d226495e283 ">
              <p style="margin-bottom:0;">
                <code>groupAccountId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226495e289 ">
              <p style="margin-bottom:0;">The group Id of the census members whose policies are to be
                retrieved. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d226495e283 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226495e289 ">
              <p>Required if <code>contractId</code> isn't used.</p>
              <p>The effective date of the
                policy.</p>
              <p style="margin-bottom:0;">This date must always be the GMT date of the policy's
                effective date.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d226495e283 ">
              <p style="margin-bottom:0;">
                <code>contractId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226495e289 ">
              <p>Required if <code>effectiveDate</code> isn't used.</p>
              <p style="margin-bottom:0;">Retrieves the enrollment start date as
                the effective date of the policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d226495e283 ">
              <p style="margin-bottom:0;">
                <code>includeOptionalCoverages</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226495e289 ">
              <p style="margin-bottom:0;">If true, the service retrieves optional coverage of the
                enrollments.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d226495e283 ">
              <p style="margin-bottom:0;">
                <code>omitChildProducts</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226495e289 ">
              <p style="margin-bottom:0;">If false, the service retrieves coverage of the
                enrollments.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service doesn't take an input JSON.

## Output JSON

The output JSON is a list of census members, with First Name, Last Name, Census Member Id, and Contact Id, with its enrollments. ​ ​ ​

The ​Enrollments​ node has product details and ​Dependents​​ nodes when there are dependents. It also includes child products and coverage details. ​ ​ ​

The ​Dependents​ node consists of ​First Name​​, ​Last Name​​, ​Id​​, ​Relationship Type​​, ​Contact Id​​, and ​Party Id​​.

Here's the format of the output JSON:

```json
{
  "totalSize": numberOfPrimaryMembersRetrievedWithEnrollments,
  "records": [
    {
      "FirstName": "primaryMemberFirstName",
      "LastName": "primaryMemberLastName",
      "Id": "primaryMemberGroupCensusMemberId",
      "contactId": "primaryMemberContactId",
      "enrollments": {
        "totalSize": primary member's number of enrollments,
        "records": [
          {
            "policyNumber": "policy number",
            "Id": "policy Id",
            "productId": "policy's product id",
            "accountId": "policy's account id",
            "primaryMemberContactId": "primaryMemberContactId",
            "productName": "policy's product name",
            "Name": "policy's product name",
            "EffectiveStart": "policy effective date",
            "EffectiveEnd": "policy expiration date",
            "Price": 0,
            "planId": "policy product's plan id",
            "contractId": "contract id",
            "ProductCode": "product code",
            "RecordTypeName__c": "Product",
            "attributeCategories": {},
            "Term": "policy term",
            "attributeSelectedValues": "{}",
            "childProducts": {
              "totalSize": numberOfChildProductsOfThePolicyProduct,
              "records": [
                {
                  "productId": "productIdOfTheChildProduct",
                  "productName": "productNameOfTheChildProduct",
                  "ProductCode": "productCodeOfTheChildProduct",
                  "Name": "productNameOfTheChildProduct",
                  "pciId": "productChildItemIdOfTheChildProduct",
                  "isOptional": ifThisIsAnOptionalCoverage,
                  "attributeSelectedValues": "{}",
                  "isSelected": true,
                  "Id": "coverageId",
                  "PricingSource": "pricingSource",
                  "attributeCategories": {}
                }
              ]
            },
            "dependents": {
              "totalSize": primary member's number of dependents,
              "records": [
                {
                  "Id": "record id",
                  "FirstName": "dependentsFirstName",
                  "LastName": "dependentsLastName",
                  "relationshipType": "relationshipType",
                  "partyId": "contact's party id",
                  "contactId": "dependent's contact Id"
                }
              ]
            }
          }
        ]
      }
    }
  ]
}
```