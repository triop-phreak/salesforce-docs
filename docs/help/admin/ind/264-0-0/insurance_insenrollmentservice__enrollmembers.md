---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e434244ae52389279ce0cd4b6a0f4cceecd0eff0e34dee48a8deb77421a1cecf
title: InsEnrollmentService:enrollMembers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insenrollmentservice__enrollmembers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__enrollmembers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ce1206bc5ba25570defe5cf5b53c3662491eed856107a55b2ed8fa1d90d6afc
description: Use this service to enroll census members into their selected plans.
products:
  - Insurance
release: "264"
---
# InsEnrollmentService:enrollMembers

Use this service to enroll census members into their selected plans.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important From Winter '23 onward, we have [InsEnrollmentServiceStd:enrollMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd__enrollmembers.htm&release=264.0.0&type=5 "Use this service to enroll census members into their selected plans.") service enabled to work with Salesforce Standard Data Model for Financial Services Cloud and Health Cloud. Existing customers can continue to use this service, but no further enhancements will be provided in the Insurance Managed Package.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Enrollment services can either write to the Insurance Policy and related objects (Harmonized policy data model) or Asset objects (Vlocity model), depending on the `isFsc` parameter, and the custom setting for `defaultIsFSCOption`.

From the Vlocity Health and Insurance Summer '21 release onward, the service also supports the Person Account flow.

If you're using Vlocity Package Data Model, we don't support enrollment for products that are inactive or that have a future date set as the effective date.

Class: `InsEnrollmentService`

Method: `enrollMembers`

## How It Works

1. The service first queries for Group Census Members either a) via all members for a given `censusId` or b) via only those members specified in the `censusMembersIds` list.
2. It then searches for pre-enrolled plans linked to each member by the Group Census Member Plan (`GroupCensusMemberPlan__c`).
3. The plans products for each member are returned.
4. If the product is part of the contract, then a policy record (Insurance Policy or Asset) is created. The type of policy that gets created, depends on the `isFsc` parameter, and the custom setting for `defaultIsFSCOption` as is described in this table.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Policies Created by the Service">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222561e132">
                  <p style="margin-bottom:0;">Custom Settings&nbsp;&gt;&nbsp;Insurance Configuration
                    Setup&gt;defaultIsFSCOption</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222561e138">
                  <p style="margin-bottom:0;">IsFsc Parameter</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222561e144">
                  <p style="margin-bottom:0;">Policies Created</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Custom Settings&nbsp;>&nbsp;Insurance Configuration Setup>defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e132 ">
                  <p style="margin-bottom:0;">True</p>
                </td>

                <td data-label="IsFsc Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e138 ">
                  <p style="margin-bottom:0;">NA</p>
                </td>

                <td data-label="Policies Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e144 ">
                  <p style="margin-bottom:0;">InsurancePolicy</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Custom Settings&nbsp;>&nbsp;Insurance Configuration Setup>defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e132 ">
                  <p style="margin-bottom:0;">False</p>
                </td>

                <td data-label="IsFsc Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e138 ">
                  <p style="margin-bottom:0;">True</p>
                </td>

                <td data-label="Policies Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e144 ">
                  <p style="margin-bottom:0;">InsurancePolicy</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Custom Settings&nbsp;>&nbsp;Insurance Configuration Setup>defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e132 ">
                  <p style="margin-bottom:0;">False</p>
                </td>

                <td data-label="IsFsc Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e138 ">
                  <p style="margin-bottom:0;">False</p>
                </td>

                <td data-label="Policies Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e144 ">
                  <p style="margin-bottom:0;">Asset</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Custom Settings&nbsp;>&nbsp;Insurance Configuration Setup>defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e132 ">
                  <p style="margin-bottom:0;">NA</p>
                </td>

                <td data-label="IsFsc Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e138 ">
                  <p style="margin-bottom:0;">True</p>
                </td>

                <td data-label="Policies Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e144 ">
                  <p style="margin-bottom:0;">InsurancePolicy</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Custom Settings&nbsp;>&nbsp;Insurance Configuration Setup>defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e132 ">
                  <p style="margin-bottom:0;">NA</p>
                </td>

                <td data-label="IsFsc Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e138 ">
                  <p style="margin-bottom:0;">False</p>
                </td>

                <td data-label="Policies Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e144 ">
                  <p style="margin-bottom:0;">Asset</p>
                </td>

              </tr>
            </tbody>
          </table>
5. You can [create Person Accounts](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__createaccounts.htm&release=264.0.0&type=5 "Use this service to create Person Accounts for the members in the given census.") for the members in the given census. To support the Person Account flow:
    
    This flow goes through census members.
    
    If `accountId` is not null, the service uses accountId as `Policy.NameInsured` and creates `InsurancePolicyParticipants`’ `PrimaryParticipantAccountId` and `RelatedParticipantAccountId`.
    
    If `accountId` is null, the service uses `groupAccountId` as `NameInsured` and `contactId` as `InsurancePolicyParticipants`’ `PrimaryParticipantContactId` and `RelatedParticipantContactId`.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    The Person Account is only enabled for Insurance Policy objects, not for Asset.
6. Insurance Policy or Asset is created only for primary member and not its dependent. In order to specify the dependent details in the policies:
    
    1. For Insurance Policy: The dependent information is created in a separate object called `InsurancePolicyParticipants`. A record is created for the Primary member as well.
    2. For Assets: Dependents who are enrolled into the Asset are maintained in the `AssetPartyRelationship__c`. No record is created for Primary member in `AssetPartyRelationship__c`.
7. For coverage items:
    
    1. Insurance Policy: Service creates Insurance Policy Coverages (`InsurancePolicyCoverages`).
    2. Asset: Service creates Policy Coverages (`AssetCoverage__c`).

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222561e404">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222561e410">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e404 ">
              <p style="margin-bottom:0;">
                <code>isFsc</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e410 ">
              <p>Determines whether to create the policies as&nbsp;Asset&nbsp;records or
                as&nbsp;InsurancePolicy&nbsp;records. The value of the parameter is honored:</p>
              <ul>
                <li>
                  <p>If the&nbsp;<code>Custom Settings</code>&nbsp;&gt;&nbsp;<code>Insurance
                                Configuration Setup&nbsp;</code>has
                    the&nbsp;<code>defaultIsFSCOption</code>&nbsp;set to&nbsp;<code>false</code>.</p>
                </li>

                <li>
                  <p>Or, if there’s no&nbsp;<code>defaultIsFSCOption</code>, the value of
                    this parameter is taken.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e404 ">
              <p style="margin-bottom:0;">
                <code>censusMemberIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e410 ">
              <p>Required if&nbsp;<code>censusId</code> isn’t used.</p>
              <p style="margin-bottom:0;">Id of the
                specific census members to be enrolled.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e404 ">
              <p style="margin-bottom:0;">
                <code>censusId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e410 ">
              <p>Required if&nbsp;<code>censusMemberIds</code> isn’t used.</p>
              <p style="margin-bottom:0;">Id
                of the census containing all census members to be enrolled.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e404 ">
              <p style="margin-bottom:0;">
                <code>contractId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e410 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Id of the contract that the members belong to
                and the plans that they’ll be enrolled in.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e404 ">
              <p style="margin-bottom:0;">
                <code>dependentRoleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e410 ">
              <p style="margin-bottom:0;">This option is only applicable to FSC policies. The default value is
                <code>Member</code>. The <code>Role</code> field in
                <code>InsurancePolicyParticipant</code> sets with this value, for all
                dependents.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e404 ">
              <p style="margin-bottom:0;">
                <code>primaryRoleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e410 ">
              <p>This option is only applicable to FSC policies.</p>
              <p>The
                default value is&nbsp;<code>Policyholder.</code>
              </p>
              <p style="margin-bottom:0;">The
                <code>Role</code> field
                in&nbsp;<code>InsurancePolicyParticipant</code>&nbsp;follows this value for primary
                members.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e404 ">
              <p style="margin-bottom:0;">
                <code>spousalRelationshipName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e410 ">
              <p>This option is only applicable to FSC policies.</p>
              <p>The
                default value is&nbsp;<code>Dependent.</code>
              </p>
              <p style="margin-bottom:0;">The
                <code>RelationshipToInsured</code> field
                in&nbsp;<code>InsurancePolicyParticipant</code>&nbsp;follows this value for
                dependents who are tagged as spouses.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e404 ">
              <p style="margin-bottom:0;">
                <code>memberPlanIntegrationProcedure</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e410 ">
              <p style="margin-bottom:0;" id="insurance_insenrollmentservice__enrollmembers__uuid-c300082f-e8c5-72f1-a89b-5bb89ff22a03_para-idm3283267259149042"><a name="insurance_insenrollmentservice__enrollmembers__uuid-c300082f-e8c5-72f1-a89b-5bb89ff22a03_para-idm3283267259149042"><!-- --></a>Initiates a custom integration procedure based on the user configuration.
                When you use this option, it passes all options of the service to the
                custom integration procedure and all policy Ids as input to integrate with
                the object, for example the insurance policy object with the member
                plan.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Output JSON

The list of policies created by the service.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222561e671">
              <p style="margin-bottom:0;">
                <code>assetIds</code>
              </p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222561e680">
              <p style="margin-bottom:0;"><code>InsurancePolicy</code>&nbsp;record IDs if the service is creating
                FSC records, otherwise, these are&nbsp;Asset&nbsp;record IDs</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="assetIds" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e671 ">
              <p style="margin-bottom:0;">
                <code>policyIds</code>
              </p>
            </td>

            <td data-label="InsurancePolicy&nbsp;record IDs if the service is creating FSC records, otherwise, these are&nbsp;Asset&nbsp;record IDs" class="slds-cell-wrap" style="vertical-align:top;" headers="d222561e680 ">
              <p style="margin-bottom:0;"><code>InsurancePolicy</code>&nbsp;record IDs. This option doesn’t appear
                in Non-FSC records.</p>
            </td>

          </tr>
        </tbody>
      </table>

```
{
   "assetIds":[
      {
         "assetId":"0036F00002Q4wlSQAR"
      },
      {
         "assetId":"0036F00002Q4wlSQAQ"
      }
   ],
   "policyIds":[
      "0036F00002Q4wlSQAR",
      "0036F00002Q4wlSQAQ"
   ]
}
```