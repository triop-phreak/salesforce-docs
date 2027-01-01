---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1988f2706df61f1ea79a4efb582f2437bb256bb4b48e83f590635b1d9686f414
title: The InsPolicy FSC-Vlocity Mapping Interface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_the_inspolicy_fsc_vlocity_mapping_interface_650389.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_the_inspolicy_fsc_vlocity_mapping_interface_650389.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7aa896401a1ac99bcc8149efb724f8d20f08746289f3358d4bb506d5299ef2bd
description: The InsPolicy interface is a generic service interface that lets Vlocity policy services work with any policy data model, including the Salesforce FSC Insurance Policy data model.
products:
  - Insurance
release: "264"
---
# The InsPolicy FSC-Vlocity Mapping Interface

The InsPolicy interface is a generic service interface that lets Vlocity policy services work with any policy data model, including the Salesforce FSC Insurance Policy data model.

The InsPolicyService and InsPolicyRevenueScheduleService services perform their business logic on the InsPolicy interface instead of on the Vlocity policy data model directly.

Beginning with Winter '20, Vlocity Insurance policy services no longer interact with database objects and fields directly. Instead, they rely on the caller to fetch or post data to database objects and fields using Omnistudio Data Mappers or Apex classes. The `Get` Data Mapper or Apex class needs to fetch data, and conform that data to the InsPolicy interface for policy services. The `Post` Data Mapper or Apex class needs to accept the InsPolicy interface from policy services, and post the data to the database.

## Vlocity Insurance Policy to Salesforce FSC Policy Data Model Mapping

Here's how Vlocity objects map to Salesforce FSC objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249564e61">
              <p style="margin-bottom:0;">Vlocity Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249564e67">
              <p style="margin-bottom:0;">FSC Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249564e73">
              <p style="margin-bottom:0;">Notes</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Vlocity Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e61 ">
              <p style="margin-bottom:0;">
                <code>Asset</code>
              </p>
            </td>

            <td data-label="FSC Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e67 ">
              <p style="margin-bottom:0;">
                <code>InsurancePolicy</code>
              </p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e73 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e61 ">
              <p style="margin-bottom:0;">
                <code>AssetCoverage__c</code>
              </p>
            </td>

            <td data-label="FSC Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e67 ">
              <p style="margin-bottom:0;">
                <code>InsurancePolicyCoverage</code>
              </p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e73 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e61 ">
              <p style="margin-bottom:0;">
                <code>AssetInsuredItem__c</code>
              </p>
            </td>

            <td data-label="FSC Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e67 ">
              <p style="margin-bottom:0;">
                <code>InsurancePolicyAsset</code>
              </p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e73 ">
              <p style="margin-bottom:0;">For InsurancePolicyAsset, an associated CustomerProperty record is required via the CustomerPropertyId field on the InsurancePolicyAsset. This is a Salesforce FSC-specific object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e61 ">
              <p style="margin-bottom:0;">
                <code>AssetPartyRelationship__c</code>
              </p>
            </td>

            <td data-label="FSC Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e67 ">
              <p style="margin-bottom:0;">
                <code>InsurancePolicyParticipant</code>
              </p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e73 ">
              <p style="margin-bottom:0;">For InsurancePolicyParticipant, an associated Contact record is required via the PrimaryParticipantContactId on the InsurancePolicyParticipant.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e61 ">
              <p style="margin-bottom:0;">
                <code>InsuredItemPartyRelationship__c</code>
              </p>
            </td>

            <td data-label="FSC Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e67 ">
              <p style="margin-bottom:0;">
                <code>InsurancePolicyMemberAsset</code>
              </p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e73 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e61 ">
              <p style="margin-bottom:0;">
                <code>AssetTransaction__c</code>
              </p>
            </td>

            <td data-label="FSC Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e67 ">
              <p style="margin-bottom:0;">
                <code>InsurancePolicyTransaction__c</code>
              </p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e73 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e61 ">
              <p style="margin-bottom:0;">
                <code>AssetPricingAdjustment__c</code>
              </p>
            </td>

            <td data-label="FSC Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e67 ">
              <p style="margin-bottom:0;">
                <code>InsurancePolicyPricingAdjustment__c</code>
              </p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e73 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e61 ">
              <p style="margin-bottom:0;">
                <code>AssetRevenueScheduleEntry__c</code>
              </p>
            </td>

            <td data-label="FSC Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e67 ">
              <p style="margin-bottom:0;">
                <code>InsurancePolicyRevenueScheduleEntry__c</code>
              </p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e73 ">

            </td>

          </tr>
        </tbody>
      </table>

## Data Mappers and Custom Classes

The Insurance Industries Extension package comes with Data Mappers and custom classes that you can use in conjunction with InsPolicyService and InsPolicyRevenueScheduleService services.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

You can change the contents of these Data Mappers to fit your business needs.

For example, you can use the `additionalFields` key to query your own custom fields and add them to the Data Mappers we provide.

These fields won't show up on the Vlocity policy UI, but you can map attribute values to these custom fields using the InsPolicyService:createUpdatePolicy and InsPolicyService:createPolicyVersion services.

These Data Mappers and custom classes let you use these services with the Salesforce FSC data model without having to write your own Data Mappers or custom classes.

- getFSCPolicyDetail
    
    Retrieves FSC data model and converts it to InsPolicy interface
- postFSCPolicyDetailGeneric
    
    Takes in InsPolicy interface, converts it to FSC data model, and inserts the records
- postVersionFSCPolicyDetail
    
    Takes in InsPolicy interface, converts it to FSC data model, and inserts the records. The main difference from postFSCPolicyDetailGeneric is that any transaction and revenue schedule records are linked to the original policy version instead of the newly created policy
- updateFSCPolicyDetailGeneric
    
    Takes in InsPolicy interface, converts it to FSC data model, and updates the target records
- postFSCPolicyTransaction
    
    Takes in InsPolicy interface, specifically `InsTransaction`, converts it to an `InsurancePolicyTransaction__c` record, and inserts the record
- getFSCPolicyRevenue
    
    Retrieves the FSC data model, specifically the InsurancePolicyTransaction\_\_c and InsurancePolicyRevenueSchedule\_\_c records, and converts it to the InsPolicy interface
- updateFSCPolicyRevenue
    
    Takes in InsPolicy interface, specifically the InsRevenue, converts it to InsurancePolicyRevenueScheulde\_\_c records, and updates the target records
- postFSCPolicyRevenue
    
    Takes in InsPolicy interface, specifically the InsRevenue, converts it to InsurancePolicyRevenueScheulde\_\_c records, and inserts the records

The custom classes included with the Insurance Industries Extension package are:

- CancelPolicyRevenue
    
    Takes in InsPolicy interface, specifically the InsRevenue, and deletes/updates the associated InsurancePolicyRevenueSchedule\_\_c records
- GetInsurancePolicy
    
    Retrieves FSC data model and converts it to InsPolicy interface

To add these Data Mappers and custom classes to your org, see [Add Insurance Industries Extension Data Mappers and Custom Classes to Your Org](https://help.salesforce.com/s/articleView?id=ind.insurance_add_iie_data_mappers_and_custom_classes_to_your_org.htm&release=264.0.0&type=5 "The Insurance Industries Extension package comes with Omnistudio Data Mappers and custom classes that you can use in conjunction with InsPolicyService and InsPolicyRevenueScheduleService services. Add these Data Mappers and custom classes to your org, and change the contents of the Data Mappers to fit your business needs.").

## Policy Service to Data Mapper and Custom Class Mapping

Here's a list of Policy services and the Data Mappers or Custom Classes they use for Insurance Industries Extension.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249564e448">
              <p style="margin-bottom:0;">Vlocity Insurance Service</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249564e454">
              <p style="margin-bottom:0;">Related Service Option: Data Raptor or Custom Class</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Vlocity Insurance Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e448 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createupdatepolicy.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create a new insurance policy or to update an existing policy with new information.">InsPolicyService:createUpdatePolicy</a>
              </p>
            </td>

            <td data-label="Related Service Option: Data Raptor or Custom Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e454 ">
              <p style="margin-bottom:0;">
                <code>postDataDRBundleName: postFSCPolicyDetailGeneric</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Insurance Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e448 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpolicyversion.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create a new version of an existing policy, while maintaining the existing policy record as-is.">InsPolicyService:createPolicyVersion</a>
              </p>
            </td>

            <td data-label="Related Service Option: Data Raptor or Custom Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e454 ">
              <ul>
                <li>
                  <p>
                    <code>getDataDRBundleName: getFSCPolicyDetail</code>
                  </p>
                </li>

                <li>
                  <p>
                    <code>updateDataDRBundleName: updateFSCPolicyDetailGeneric</code>
                  </p>
                </li>

                <li>
                  <p>
                    <code>postDataDRBundleName: postVersionFSCPolicyDetailGeneric</code>
                  </p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Insurance Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e448 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getmodifiedpolicy.htm&amp;release=264.0.0&amp;type=5" title="Use this service when a user makes changes to the insured items or insured parties in an existing policy. The service takes the changes the user makes and returns modified policy data, including the recalculated price.">InsPolicyService:getModifiedPolicy</a>
              </p>
            </td>

            <td data-label="Related Service Option: Data Raptor or Custom Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e454 ">
              <p style="margin-bottom:0;">
                <code>getDataDRBundleName: getFSCPolicyDetail</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Insurance Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e448 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getinsureditems.htm&amp;release=264.0.0&amp;type=5" title="Use this service to find and return insured items and insured parties from a policy (asset).">InsPolicyService:getInsuredItems</a>
              </p>
            </td>

            <td data-label="Related Service Option: Data Raptor or Custom Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e454 ">
              <p style="margin-bottom:0;">
                <code>getDataDRBunldeName: getFSCPolicyDetail</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Insurance Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e448 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__removeinsureditem.htm&amp;release=264.0.0&amp;type=5" title="Use this service to remove an insured item from an existing policy.">InsPolicyService:removeInsuredItem</a>
              </p>
            </td>

            <td data-label="Related Service Option: Data Raptor or Custom Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e454 ">
              <p style="margin-bottom:0;">
                <code>getDataDRBundleName: getFSCPolicyDetail</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Insurance Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e448 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__preparetocancelpolicy.htm&amp;release=264.0.0&amp;type=5" title="Use this service to calculate the premium price difference before canceling a policy. The service prorates the premium, fee, and tax amounts, and calculates the premium, fee, and tax refund.">InsPolicyService:prepareToCancelPolicy</a>
              </p>
            </td>

            <td data-label="Related Service Option: Data Raptor or Custom Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e454 ">
              <p style="margin-bottom:0;">
                <code>getDataDRBundleName: getFSCPolicyDetail</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Insurance Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e448 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__cancelpolicy.htm&amp;release=264.0.0&amp;type=5" title="Use this service to cancel an existing insurance policy.">InsPolicyService:cancelPolicy</a>
              </p>
            </td>

            <td data-label="Related Service Option: Data Raptor or Custom Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e454 ">
              <ul>
                <li>
                  <p>
                    <code>getDataDRBundleName: getFSCPolicyDetail</code>
                  </p>
                </li>

                <li>
                  <p>
                    <code>updateDataDRBundleName: updateFSCPolicyDetailGeneric</code>
                  </p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Insurance Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e448 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createtransaction.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create a transaction on a target policy.">InsPolicyService:createTransaction</a>
              </p>
            </td>

            <td data-label="Related Service Option: Data Raptor or Custom Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e454 ">
              <p style="margin-bottom:0;">
                <code>postDataDRBundleName: postFSCPolicyTransaction</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Insurance Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e448 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getpolicydetails.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get the coverages, insured items, pricing, and other information for an existing insurance policy, including optional coverages that weren't selected.">InsPolicyService:getPolicyDetails</a>
              </p>
            </td>

            <td data-label="Related Service Option: Data Raptor or Custom Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e454 ">
              <p style="margin-bottom:0;">
                <code>getDataDRBundleName: getFSCPolicyDetail</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Insurance Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e448 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyrevenuescheduleservice__createrevenueschedule.htm&amp;release=264.0.0&amp;type=5" title="This service creates a monthly revenue schedule for a policy, starting on the effective date of the policy and ending on the expiration date of the policy term.">InsPolicyRevenueScheduleService:createRevenueSchedule</a>
              </p>
            </td>

            <td data-label="Related Service Option: Data Raptor or Custom Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e454 ">
              <ul>
                <li>
                  <p>
                    <code>getDataDRBundleName: getFSCPolicyRevenue</code>
                  </p>
                </li>

                <li>
                  <p>
                    <code>postDataDRBundleName: postFSCPolicyRevenue</code>
                  </p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Insurance Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e448 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyrevenuescheduleservice__modifyrevenueschedule.htm&amp;release=264.0.0&amp;type=5" title="This service takes in the modifications done to the policy. Based on the changes to total policy premium and the modification date, it recalculates the revenue schedule to adjust the unpaid monthly premiums (unearned revenue).">InsPolicyRevenueScheduleService:modifyRevenueSchedule</a>
              </p>
            </td>

            <td data-label="Related Service Option: Data Raptor or Custom Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e454 ">
              <ul>
                <li>
                  <p>
                    <code>getDataDRBundleName: getFSCPolicyRevenue</code>
                  </p>
                </li>

                <li>
                  <p>
                    <code>updateDataDRBundleName: updateFSCPolicyRevenue</code>
                  </p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Insurance Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e448 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyrevenuescheduleservice__cancelrevenueschedule.htm&amp;release=264.0.0&amp;type=5" title="When a policy is canceled, this service adjusts the revenue schedule to calculate revenue until the cancellation date.">InsPolicyRevenueScheduleService:cancelRevenueSchedule</a>
              </p>
            </td>

            <td data-label="Related Service Option: Data Raptor or Custom Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d249564e454 ">
              <ul>
                <li>
                  <p>
                    <code>getDataDRBundleName: getFSCPolicyRevenue</code>
                  </p>
                </li>

                <li>
                  <p>
                    <code>cancelRevenueCustomClassName: CancelPolicyRevenue</code>
                  </p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Creating Your Own Custom Classes

If the Data Mappers and custom classes included with the Insurance Industries Extension package don't work for your business needs, you can write your own custom classes to work with the InsPolicy interface to get or post data in the Salesforce FSC policy object. See [Create Custom Classes for the InsPolicy Interface](https://help.salesforce.com/s/articleView?id=ind.insurance_create_custom_classes_for_the_inspolicy_interface_650699.htm&release=264.0.0&type=5 "If the Omnistudio Data Mappers and custom classes included with the Insurance Industries Extension package don't work for your business needs, you can write your own custom classes to work with the InsPolicy interface to get or post data in the Salesforce FSC policy object.").

- **[Add Insurance Industries Extension Data Mappers and Custom Classes to Your Org](https://help.salesforce.com/s/articleView?id=ind.insurance_add_iie_data_mappers_and_custom_classes_to_your_org.htm&release=264.0.0&type=5)**  
    The Insurance Industries Extension package comes with Omnistudio Data Mappers and custom classes that you can use in conjunction with InsPolicyService and InsPolicyRevenueScheduleService services. Add these Data Mappers and custom classes to your org, and change the contents of the Data Mappers to fit your business needs.
- **[Create Custom Classes for the InsPolicy Interface](https://help.salesforce.com/s/articleView?id=ind.insurance_create_custom_classes_for_the_inspolicy_interface_650699.htm&release=264.0.0&type=5)**  
    If the Omnistudio Data Mappers and custom classes included with the Insurance Industries Extension package don't work for your business needs, you can write your own custom classes to work with the InsPolicy interface to get or post data in the Salesforce FSC policy object.