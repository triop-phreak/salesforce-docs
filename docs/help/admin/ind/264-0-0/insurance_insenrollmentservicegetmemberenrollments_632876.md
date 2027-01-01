---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2001e9bfb74d1fe6769c1e3ac46bf42fb93964f48f81f0451b777147845f26bb
title: InsEnrollmentService:getMemberEnrollments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insenrollmentservicegetmemberenrollments_632876.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicegetmemberenrollments_632876.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11a39560bec2b5cdd59de00a013a766e6a7f3f02d33ea040f73c810167d06f3f
description: Use this service to retrieve current enrollments for a member so they can edit the benefits. This service also takes one or more census member Ids and returns enrolled plans for the member and their dependents.
products:
  - Insurance
release: "264"
---
# InsEnrollmentService:getMemberEnrollments

Use this service to retrieve current enrollments for a member so they can edit the benefits. This service also takes one or more census member Ids and returns enrolled plans for the member and their dependents.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important From Winter '23 onward, we have [InsEnrollmentServiceStd:getMemberEnrollments](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicegetmemberenrollmentsstd_632876.htm&release=264.0.0&type=5 "Use this service to retrieve current enrollments for a member. This service takes one or more census member Ids and returns enrolled plans for the member and associated dependents.") service enabled to work with Salesforce Standard Data Model for Financial Services Cloud and Health Cloud. Existing customers can continue to use this service, but no further enhancements will be provided in the Insurance Managed Package.

Class: `InsEnrollmentService`

Method: `getMemberEnrollments`

There are two flows to invoke the getMemberEnrollments service:

- Insurance Policy Flow: It’s triggered when the value of `isFsc` is true.
    
    - Person Accounts flow is triggered when `isFsc` is true and `GroupCensusMember__c.AccountId__c` field is populated.
    - Non-Person Accounts flow is triggered when `GroupCensusMember__c.AccountId__c` field isn’t populated.
- Asset Flow: It’s triggered when the value of `IsFsc` is false.

## How It Works When Using Insurance Policy Records

The Insurance Policy flow is applicable when the value of `isFsc` is true. The service does the following:

1. If no `effectiveDate` is provided in the input, the service uses the `contractId` parameter to retrieve `Contract.EnrollmentStartDate__c`. See `effectiveDate` and `contractId` parameters in the Remote Options section for more information.
2. Returns the policies as `InsurancePolicy` records. For Insurance Policy, the service supports both the Person Accounts flow and the Non-Person Accounts flow explained as:
    
    Person Accounts Flow
    
    This flow is applicable when census members are associated to person accounts.
    
    1. If `groupAccountId` is the input, the service uses ACR to retrieve the `personAccountIds` of the census members associated with the `groupAccountId`. It returns all Insurance Policies where `nameInsuredId` matches these `personAccountIds` and `effectiveDate` match the `effectiveDate` provided in the input.
    2. If `censusMemberIds` is the input, the service retrieves the `GroupCensusMember__c` records. See `censusMemberIds` parameter in Remote Options section for more information. If the `AccountId__c` field of the census members is populated, then we use these `personAccountIds` (GroupCensusMember\_\_c.AccountId\_\_c). It returns all Insurance Policies where `nameInsuredId` matches `personAccountIds` and `effectiveDate` match the `effectiveDate` provided in the input.
    
    Non-Person Accounts Flow
    
    This flow is applicable when census members are associated to contacts.
    
    1. The service uses `accountId` to retrieve the `InsurancePolicy` object for the census members. It’s a mandatory parameter for non-person accounts flow.
    2. If `censusMemberIds` field is provided in the input, the service retrieves the `GroupCensusMember__c` records. If the `AccountId__c` field of the census members isn’t populated, then the service retrieves the policies of the members using the `GroupCensusMember__c.ContactId__c`, `accountId`, and `effectiveDate`. The type of policy that gets retrieved depends on the `isFsc` parameter, and the custom setting for `defaultIsFSCOption` as is described in this table:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Policies Retrieved by the Service">
                <colgroup>
                  <col>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297706e285">
                      <p style="margin-bottom:0;">Custom Settings&nbsp;&gt;&nbsp;Insurance Configuration
                        Setup&gt;defaultIsFSCOption</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297706e291">
                      <p style="margin-bottom:0;">IsFsc Parameter</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297706e297">
                      <p style="margin-bottom:0;">Policies Retrieved</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Custom Settings&nbsp;>&nbsp;Insurance Configuration Setup>defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e285 ">
                      <p style="margin-bottom:0;">True</p>
                    </td>

                    <td data-label="IsFsc Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e291 ">
                      <p style="margin-bottom:0;">NA</p>
                    </td>

                    <td data-label="Policies Retrieved" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e297 ">
                      <p style="margin-bottom:0;">InsurancePolicy</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Custom Settings&nbsp;>&nbsp;Insurance Configuration Setup>defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e285 ">
                      <p style="margin-bottom:0;">False</p>
                    </td>

                    <td data-label="IsFsc Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e291 ">
                      <p style="margin-bottom:0;">True</p>
                    </td>

                    <td data-label="Policies Retrieved" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e297 ">
                      <p style="margin-bottom:0;">InsurancePolicy</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Custom Settings&nbsp;>&nbsp;Insurance Configuration Setup>defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e285 ">
                      <p style="margin-bottom:0;">NA</p>
                    </td>

                    <td data-label="IsFsc Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e291 ">
                      <p style="margin-bottom:0;">True</p>
                    </td>

                    <td data-label="Policies Retrieved" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e297 ">
                      <p style="margin-bottom:0;">InsurancePolicy</p>
                    </td>

                  </tr>
                </tbody>
              </table>
3. The service retrieves the parties, `InsurancePolicyParticipant` or `AssetPartyRelationship__c` of the `InsurancePolicy` or `Asset` records, respectively. For FSC, `AssetPartyRelationship__c` only has records for the primary members' dependents. `InsurancePolicyParticipant` has records for both the primary members and their dependents.
4. If `omitChildProducts` field is `false`, then the service retrieves the coverages (`AssetCoverage__c`) of the policies and their corresponding product metadata. See `omitChildProducts` parameter in Remote Options section for more information.
5. Each policy is then grouped by the primary member.

## How It Works for Assets

Assets flow is applicable when the value of `isFsc` is false. For assets records, we don't support Person Account.

The service does the following:

1. If no `effectiveDate` is provided in the input, the service uses the `contractId` parameter to retrieve `Contract.EnrollmentStartDate__c`. See `effectiveDate` and `contractId` parameters in the Remote Options section for more information.
2. The service uses `accountId` to retrieve the Asset object for the census members. It’s a mandatory parameter for Non-FSC accounts flow.
3. The service uses `censusMemberIds` to retrieve the `GroupCensusMember__c` records. See `censusMemberIds` parameter in the Remote Options section for more information.
4. If `AccountId__c` field of the census members isn’t populated, the service retrieves the policies of the members using the `GroupCensusMember__c.ContactId__c`, `accountId`, and `effectiveDate` fields. The type of policy that gets retrieved depends on the `isFsc` parameter, and the custom setting for `defaultIsFSCOption` as is described in this table.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Policies Retrieved by the Service">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297706e526">
                  <p style="margin-bottom:0;">Custom Settings&nbsp;&gt;&nbsp;Insurance Configuration
                    Setup&gt;defaultIsFSCOption</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297706e532">
                  <p style="margin-bottom:0;">IsFsc Parameter</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297706e538">
                  <p style="margin-bottom:0;">Policies Retrieved</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Custom Settings&nbsp;>&nbsp;Insurance Configuration Setup>defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e526 ">
                  <p style="margin-bottom:0;">False</p>
                </td>

                <td data-label="IsFsc Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e532 ">
                  <p style="margin-bottom:0;">False</p>
                </td>

                <td data-label="Policies Retrieved" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e538 ">
                  <p style="margin-bottom:0;">Asset</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Custom Settings&nbsp;>&nbsp;Insurance Configuration Setup>defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e526 ">
                  <p style="margin-bottom:0;">NA</p>
                </td>

                <td data-label="IsFsc Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e532 ">
                  <p style="margin-bottom:0;">False</p>
                </td>

                <td data-label="Policies Retrieved" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e538 ">
                  <p style="margin-bottom:0;">Asset</p>
                </td>

              </tr>
            </tbody>
          </table>
5. The service retrieves the parties. For Non-FSC, it retrieves `InsurancePolicyParticipant` or `AssetPartyRelationship__c`, of the `InsurancePolicy` or `Asset` records.
    
    - `AssetPartyRelationship__c` only has records for the primary members' dependents.
    - `InsurancePolicyParticipant` has records for both the primary members and their dependents.
6. If `omitChildProducts` field is `false`, the service retrieves the coverages (`InsurancePolicyCoverage` or `AssetCoverage__c`) of the policies and their corresponding product metadata. See `omitChildProducts` parameter in Remote Options section for more information.
7. Each policy is then grouped by the primary member.

## Remote Options

The service uses either the `contractId` to get the `effectiveDate` from `enrollmentStartDate` or it uses `effectiveDate` directly, which takes precedence over `contractId` if both are used.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297706e694">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297706e700">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e694 ">
              <p style="margin-bottom:0;">
                <code>censusMemberIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e700 ">
              <p style="margin-bottom:0;">List of primary census member ids.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e694 ">
              <p style="margin-bottom:0;">
                <code>accountId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e700 ">
              <p style="margin-bottom:0;">The group Id this member belongs to.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e694 ">
              <p style="margin-bottom:0;">
                <code>groupAccountId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e700 ">
              <p style="margin-bottom:0;">The group Id of the census members whose policies are&nbsp;to&nbsp;be
                retrieved. This parameter is applicable for FSC flow only.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e694 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e700 ">
              <p>Required if contractId isn’t used</p>
              <p>Effective date of the
                policy.</p>
              <p style="margin-bottom:0;">This date must always be the GMT date of the policy's
                effective date.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e694 ">
              <p style="margin-bottom:0;">
                <code>contractId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e700 ">
              <p>Required if effectiveDate isn’t used.</p>
              <p style="margin-bottom:0;">Can be used
                instead of <code>effectiveDate</code> to retrieve&nbsp;enrollment start date as
                the effective date of the policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e694 ">
              <p style="margin-bottom:0;">
                <code>includeOptionalCoverages</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e700 ">
              <p style="margin-bottom:0;">If true, service retrieves optional coverages of the
                enrollments.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e694 ">
              <p style="margin-bottom:0;">
                <code>omitChildProducts</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e700 ">
              <p style="margin-bottom:0;">If false, service retrieves&nbsp;coverages of the
                enrollments.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e694 ">
              <p style="margin-bottom:0;">
                <code>isFsc</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d297706e700 ">
              <ul>
                <li>
                  <p>Determines whether to retrieve the policies from the&nbsp;Asset&nbsp;records
                    or the&nbsp;InsurancePolicy&nbsp;records.</p>
                </li>

                <li>
                  <p>If the&nbsp;<code>Custom Settings</code>&nbsp;&gt; <code>Insurance
                                Configuration Setup</code>&nbsp;has
                    the&nbsp;<code>defaultIsFSCOption</code>&nbsp;set to&nbsp;<code>false</code>&nbsp;or if
                    there’s no&nbsp;<code>defaultIsFSCOption</code>, the value of this
                    parameter is honored.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service doesn’t take an input JSON.

## Output JSON

Here's the format of the output JSON:

- The output JSON is a list of census members, with First Name, Last Name, Census Member Id, and Contact Id, with its enrollments.
- The `Enrollments` node has product details and `Dependents` nodes if there are dependents. It also includes child Products and coverage details.
- The `Dependents` node consists of `First Name`, `Last Name`, `Id`, `RelationshipType`, `ContactId`, and `PartyId`.

```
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

Here's an example of output JSON:

```
{
  "totalSize": 1,
  "records": [
    {
      "FirstName": "Scott",
      "LastName": "Matthews",
      "Id": "a386F000000yq5LQAQ",
      "contactId": "0036F00002Q4wlSQAR",
      "enrollments": {
        "totalSize": 1,
        "records": [
          {
            "policyNumber": "AA232SDTJ",
            "Id": "02i6F000004XE2jQAG",
            "productId": "01t6F000007sLsaQAE",
            "accountId": "0016F00002GIY4mQAH",
            "primaryMemberContactId": "0036F00002Q4wlSQAR",
            "productName": "BoMedicalProduct",
            "Name": "BoMedicalProduct",
            "EffectiveStart": "2018-04-12",
            "EffectiveEnd": "2019-02-09",
            "Price": 0,
            "planId": "a1u6F0000035QYxQAM",
            "contractId": "8006F000001GhodQAC",
            "ProductCode": "BMP",
            "RecordTypeName__c": "Product",
            "attributeCategories": {
              "totalSize": 1,
              "records": [
                {
                  "productAttributes": {
                    "records": [
                      {
                        "userValues": null,
                        "values": [
                          {
                            "disabled": true,
                            "readonly": true
                          }
                        ],
                        "isNotTranslatable": false,
                        "cloneable": true,
                        "hidden": false,
                        "hasRules": false,
                        "displaySequence": 0,
                        "label": "TestAttribute_2.2",
                        "attributeId": "a1R6F00000FNrpDUAT",
                        "filterable": true,
                        "disabled": true,
                        "readonly": true,
                        "required": false,
                        "multiselect": false,
                        "inputType": "number",
                        "dataType": "currency",
                        "code": "bfb83baa-662e-674e-9c04-2bad2dc545e1"
                      }
                    ],
                    "totalSize": 1
                  },
                  "id": "a1Q6F000009rHU0UAM",
                  "Name": "AlvinProdCattegory2",
                  "Code__c": "d7539648-3485-0218-802c-c493e727fa67"
                }
              ]
            },
            "Term": "Custom",
            "attributeSelectedValues": "{}",
            "childProducts": {
              "totalSize": 1,
              "records": [
                {
                  "productId": "01t6F00000Akx48QAB",
                  "productName": "Serious Illness",
                  "ProductCode": "SERILL",
                  "Name": "Serious Illness",
                  "pciId": "a2Q6F000001JiqHUAS",
                  "isOptional": false,
                  "attributeSelectedValues": "{}",
                  "isSelected": true,
                  "Id": "01t6F00000Akx48QAU",
                  "PricingSource": "SIPremSelected",
                  "attributeCategories": {
                    "totalSize": 1,
                    "records": [
                      {
                        "productAttributes": {
                          "records": [
                            {
                              "userValues": null,
                              "values": [
                                {
                                  "disabled": false,
                                  "readonly": false
                                }
                              ],
                              "isNotTranslatable": false,
                              "cloneable": true,
                              "hidden": false,
                              "hasRules": false,
                              "displaySequence": 1,
                              "label": "SI Amount Override",
                              "attributeId": "a1R6F00000LE7ESUA1",
                              "filterable": true,
                              "disabled": false,
                              "readonly": false,
                              "required": false,
                              "multiselect": false,
                              "inputType": "number",
                              "dataType": "currency",
                              "code": "SIOVER"
                            },
                            {
                              "rules": [
                                {
                                  "actions": {
                                    "Hide": {
                                      "client": {
                                        "params": {}
                                      },
                                      "remote": {
                                        "params": {}
                                      },
                                      "rest": {
                                        "link": null,
                                        "method": null,
                                        "params": {}
                                      }
                                    }
                                  },
                                  "expression": "%SERILL.SIOVER% > 0",
                                  "ruleType": "Hide"
                                }
                              ],
                              "userValues": null,
                              "values": [
                                {
                                  "disabled": false,
                                  "readonly": false
                                }
                              ],
                              "isNotTranslatable": false,
                              "cloneable": true,
                              "hidden": false,
                              "hasRules": true,
                              "displaySequence": 9,
                              "label": "SIB Multiplier",
                              "attributeId": "a1R6F00000LE7ERUA1",
                              "filterable": true,
                              "disabled": false,
                              "readonly": false,
                              "required": false,
                              "multiselect": false,
                              "inputType": "number",
                              "dataType": "number",
                              "code": "SIB"
                            },
                            {
                              "rules": [
                                {
                                  "actions": {
                                    "Hide": {
                                      "client": {
                                        "params": {}
                                      },
                                      "remote": {
                                        "params": {}
                                      },
                                      "rest": {
                                        "link": null,
                                        "method": null,
                                        "params": {}
                                      }
                                    }
                                  },
                                  "expression": "%SERILL.SIOVER% > 0",
                                  "ruleType": "Hide"
                                }
                              ],
                              "userValues": null,
                              "values": [
                                {
                                  "disabled": false,
                                  "readonly": false
                                }
                              ],
                              "isNotTranslatable": false,
                              "cloneable": true,
                              "hidden": false,
                              "hasRules": true,
                              "displaySequence": 10,
                              "label": "SIB Max",
                              "attributeId": "a1R6F00000LE7EQUA1",
                              "filterable": true,
                              "disabled": false,
                              "readonly": false,
                              "required": false,
                              "multiselect": false,
                              "inputType": "number",
                              "dataType": "currency",
                              "code": "SI"
                            }
                          ],
                          "totalSize": 3
                        },
                        "id": "a1Q6F00000ATYVIUA5",
                        "Name": "Benefit Calculation",
                        "Code__c": "11c2dcbf-500e-1180-4581-ff5000cb0ca6",
                        "displaySequence": 12
                      }
                    ]
                  }
                }
              ]
            },
            "dependents": {
              "totalSize": 2,
              "records": [
                {
                  "Id": "a0o6F00000WsgPtQAJ",
                  "FirstName": "Joan",
                  "LastName": "Robbins",
                  "relationshipType": "Child",
                  "partyId": "a376F000008BJIvQAJ",
                  "contactId": "a376F000008BJIvQAO"
                },
                {
                  "partyId": "a0o6F00000Wsh8QQAF",
                  "Id": "a0o6F00000Wsh8QQAR",
                  "First Name": "Max",
                  "Last Name": "Robbins",
                  "relationshipType": "Spouse",
                  "contactId": "a376F000008BJIwQAO"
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