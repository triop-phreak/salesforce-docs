---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64c74faa52d6b3986cb07a55c43977fb7dfa7d97d12c6901fc990359bdd64dc0
title: Insurance Services Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insurance_and_health_insurance_services_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_and_health_insurance_services_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2f28904036a89687cb5c935381d7d296978a9c414b98682123b4743b9f87224
description: Get quote, policy, and claims systems up and running by using an extensive catalog of Digital Insurance Platform services. The services are methods of Apex classes that carry out common actions for insurance companies and health plans. They help you build end-to-end business processes faster by reducing or eliminating the need for custom programming.
products:
  - Insurance
release: "264"
---
# Insurance Services Catalog

Get quote, policy, and claims systems up and running by using an extensive catalog of Digital Insurance Platform services. The services are methods of Apex classes that carry out common actions for insurance companies and health plans. They help you build end-to-end business processes faster by reducing or eliminating the need for custom programming.

## Service Model Basics

Services support the Vlocity Open Interface protocol with the same call signature. Service detail topics each include a section for Remote Options, Input JSON, and Output JSON. To learn more about a specific service, click its method name.

Central to an understanding of services is an understanding of the product definition. Product administrators set up products with coverages, insured items, and rating facts, and map rating procedures in the product definition.

Insurance has a defined JSON product object model that is the JSON description of a product as it is set up in Salesforce. JSON product objects are used by many services and templates to pass runtime product data between them.

See [Product JSON Structure Model](https://help.salesforce.com/s/articleView?id=ind.insurance_product_json_structure_model_609451.htm&release=264.0.0&type=5 "The product JSON object provides a portable product data object for runtime use between services and templates.") for more information.

## Explore a Service

To try a service on your own, add a Remote Action element to an OmniScript or Integration Procedure. Then add any of the services in this catalog to the Remote Action and preview your OmniScript to see how it works.

## Service Listings by Class

Review service listings by class.

- [Quote, Policy, Claims, and Group Benefits Service Listing by Class](https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_and_health_insurance_services_catalog.htm&release=264.0.0&type=5)
    
    These services apply to quote, policy, claims administration. This listing also includes group benefits services in the Vlocity Health and Vlocity Insurance managed package.
- [Group Benefits Standard Service Listing by Class](https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_and_health_insurance_services_catalog.htm&release=264.0.0&type=5)
    
    These services apply to group benefits in the Salesforce data model.

## Quote, Policy, Claims, and Group Benefits Service Listing by Class

These services apply to quote, policy, claims administration. This listing also includes Group Benefits services in the Vlocity Health and Vlocity Insurance managed package.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29565e116">
              <p style="margin-bottom:0;">Classes/Methods</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29565e122">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>ActionListService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_actionlistservice__processoncreateactions.htm&amp;release=264.0.0&amp;type=5" title="This service executes the Vlocity Action set on the State Model version of the object.">processOnCreateActions</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Executes the&nbsp;<code>OnCreate</code>&nbsp;Vlocity Action set at the State Model version of the object.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p>
                <strong>HealthFeeScheduleDataService</strong>
              </p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png" alt="Important"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="insurance_insurance_and_health_insurance_services_catalog__note_ca495318b5643c7c2ad54772e90ee207"><a name="insurance_insurance_and_health_insurance_services_catalog__note_ca495318b5643c7c2ad54772e90ee207"><!-- --></a><span class="slds-text-title_caps">Important</span>
                    <p>These services are retired from Vlocity Health&nbsp; and Vlocity Insurance Spring '22&nbsp;release and onwards.</p>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_healthfeescheduledataservice__getbasefees.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve the currently active base fee schedule data—Description, Facility Price, and Non-Facility Price, and so forth—based on the date specified.">getBaseFees</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">This service retrieves the currently active base fee schedule data—Description, Facility Price, and Non-Facility Price, and so forth—based on the date specified.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_healthfeescheduledataservice__getproviderfees.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve data from the given provider fee schedule and use the supplied date to determine the appropriate base fee schedule version.">getProviderFees</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">This service retrieves data for the currently active provider fee schedule based on the specified date.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <strong>InsAsyncBulkService</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insasyncbulkservice_getrequeststatusbyid.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get the status of the async bulk request and its details associated with the request.">getRequestStatusById</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">Use this service to get the status of the async bulk request and its details associated with the request.</td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insasyncbulkservice_getrequeststatusbyuser.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get the status of async bulk requests and information about the associated async request items.">getRequestStatusByUser</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">Use this service to get the status of async bulk requests and information about the associated async request items.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsCensusService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__addmembers.htm&amp;release=264.0.0&amp;type=5" title="Use this service to add members to a census via an input JSON. Guest user access is enabled for this service.">addMembers</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to add members to a census via JSON.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__addplanselections.htm&amp;release=264.0.0&amp;type=5" title="Use this service to insert pre-enrolled plans for each member specified in the input.">addPlanSelections</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to insert pre-enrolled plans for each member specified in the input.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__clonecensus.htm&amp;release=264.0.0&amp;type=5" title="Use this service to clone a census and all the census members.">cloneCensus</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to clone a census and all the census members.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__convertleadandcreatecensus.htm&amp;release=264.0.0&amp;type=5" title="Use this service to extend the Lead Conversion Salesforce feature, allowing users to include Lead census information and map this data to the Vlocity Group Account Census objects while converting the Lead.">ConvertLeadAnd CreateCensus</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to extend the Lead Conversion Salesforce feature, allowing users to include Lead census information and map this data to the Vlocity Group Account Census objects while converting the Lead.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__createaccounts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create Person Accounts for the members in the given census.">createAccounts</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Create Person Accounts for members in the given census.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__createcontacts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create Contacts for census members and community (portal) users.">createContacts</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Creates Contacts for census members, and also creates community (portal) users.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__deletemembers.htm&amp;release=264.0.0&amp;type=5" title="Use this service to delete the members from a census.">deleteMembers</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to delete the members from a census.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__getfields.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve field definitions and field API names for group census members and group census plans. Guest user access is enabled for this service.">getFields</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Retrieves field definitions and field API names for group census members and group census plans.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__getmemberratingfacts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve rating fact data for census members, for use as user Inputs for the InsProductService:getRatedProducts service.">getMemberRatingFacts</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">This service retrieves rating fact data for census members, for use as user Inputs for the <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedgroupproducts.htm&amp;release=264.0.0&amp;type=5" title="This service is used only with small group products that use a census. The service allows the products to be kept with the product service.">getRatedGroupProducts</a> service.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__getmembers.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve the members of a census. It also retrieves the fields. Guest user access is enabled for this service.">getMembers</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to retrieve the first 2,000 census members of the given census.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__getmemberswithplans.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve members of a census and their pre-enrolled plans. This service also retrieves field definitions for the GroupCensusMember__c&nbsp;and&nbsp;GroupCensusMemberPlan__c&nbsp;fields.">getMembersWithPlans</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to retrieve members of a census and their pre-enrolled plans as well as field definitions for the <code>GroupCensusMember__c</code>&nbsp;and&nbsp;<code>GroupCensusMemberPlan__c</code>&nbsp;fields.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__getqualifiedcensusmembers.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve members that qualify for rating per family. Filters out dependents based on age, region, number of dependents.">getQualifiedCensusMembers</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to retrieve members that qualify for rating per family. Filters out dependents based on age, region, number of dependents.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__sendmassemail.htm&amp;release=264.0.0&amp;type=5" title="Use this service to send emails to all members of a census. For example, you can use this service to send an invitation to enroll in a health insurance plan to all members of a customer's census.">sendMassEmail</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Sends all employees in a census an email, kicking off an enrollment process.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__setcensusratingfacts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to associate a Rating Fact spec to a census, and automatically extract information from the census fields to populate the Attribute Selected Values for the census, based on the Rating Fact.">setCensusRatingFacts</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Associates a Rating Fact spec to a census.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__setmemberratingfacts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to associate a Rating Facts Spec to a census member, and automatically extract information from the census member fields to populate the Attribute Selected Values for the member, based on the Rating Fact.">setMemberRatingFacts</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Associates a Rating Fact spec to a census member.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__updatemembers.htm&amp;release=264.0.0&amp;type=5" title="Use this service to update members in a census to the values in the input JSON. Guest user access is enabled for this service.">updateMembers</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to update all the members listed to the values in the JSON.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__updatememberswithplans.htm&amp;release=264.0.0&amp;type=5" title="Use this service to populate a census with primary members, their dependents, and their pre-enrolled plan.">updateMembersWithPlans</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to populate a census with primary members, their dependents, and their pre-enrolled plan.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsClaimCoverageService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimcoverageservice_createupdatecoverage.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create a claim coverage or update an existing claim coverage.">createUpdateCoverage</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Creates a new claim coverage or updates an existing claim coverage.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimcoverageservice__invokeproductrules.htm&amp;release=264.0.0&amp;type=5" title="Use this service when creating claim coverages to invoke product rules for state transitions.">invokeProductRules</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Runs rules for the claim coverage.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsClaimItemService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__add.htm&amp;release=264.0.0&amp;type=5" title="Use this service to add a claim line item to a specified claim item object.">add</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Adds a claim line item to a specified claim item object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;" id="insurance_insurance_and_health_insurance_services_catalog__uuid-375a8d3e-d428-afbb-6b94-50a0f9cc54fe_para-idm73198507216186"><a name="insurance_insurance_and_health_insurance_services_catalog__uuid-375a8d3e-d428-afbb-6b94-50a0f9cc54fe_para-idm73198507216186"><!-- --></a>
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__calculatecoverages.htm&amp;release=264.0.0&amp;type=5" title="Use this service to calculate the coverage amount and adjusted amount for a claim line item. These amounts are used as payment amount when the claims adjuster pays the claim line item.">calculateCoverages</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Calculates the payment amount for a claim line item.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__cancelpayments.htm&amp;release=264.0.0&amp;type=5" title="Use this service to cancel claim loss and expense payments.">cancelPayments</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Cancels claim loss and expense payments.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice_claimcoveragevaluation.htm&amp;release=264.0.0&amp;type=5" title="Use this service to verify that users have the authority to pay or approve amounts in different types of financial activities.">claimCoverageValuation</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Verifies that users have the authority to pay or approve amounts in different types of financial activities.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__createpayments.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create and save claim payment records based on the line item IDs and the groupPayments option.">createPayments</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Creates and saves claim payment records based on the line item IDs and the <code>groupPayments</code> option.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__delete.htm&amp;release=264.0.0&amp;type=5" title="Use this service to delete a claim line item from a claim object.">delete</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Deletes a claim line item from a claim object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__getclaimitems.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve the list of Claimants and their corresponding open ClaimCoverages with the respective line items (loss or expense).">getClaimItems</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Retrieves claim line items from a specified claim.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__getclaimlineitemfields.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve the list of fields of a field set (and optionally the field's values). This field set is specific for a particular CoverageSpec.">getClaimLineItemFields</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Gets a list of fields and values for claim line items in a specified claim.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__getcoverages.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get coverages that apply to a specific claim.">getCoverages</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Gets coverages that apply to a specific claim.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__getinsurancecodes.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get a list of insurance codes that correspond to the coverages associated with claims.">getInsuranceCodes</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Gets a list of insurance codes that correspond to the coverages associated with claims.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__getinvolveditems.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get a list of involved items (property) and/or involved people (parties) for a specific claim.">getInvolvedItems</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Returns a list of involved items (property) and/or involved people (parties) for a specific claim.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__invokeinitiatepaymentip.htm&amp;release=264.0.0&amp;type=5" title="Use this service to initiate loss or expense payments.">invokeInitiatePaymentIP</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Initiates loss or expense payments.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__saveinvolveditem.htm&amp;release=264.0.0&amp;type=5" title="Use this service to update the total reserve amount of an involved property or involved injury record.">saveInvolvedItem</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Updates the total reserve amount of an involved property or involved injury record.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__update.htm&amp;release=264.0.0&amp;type=5" title="Use this service to update a claim line item to a specified claim item object.">update</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Updates a claim line item to a specified claim item object.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsClaimRecoveryService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimrecoveryservice__getrecoveries.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get a list of claim recoveries (InsuranceClaimRecovery__c) based on a specified claim Id or claim number.">getRecoveries</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Gets a list of claim recoveries (<strong class="uicontrol">InsuranceClaimRecovery__c</strong>) based on a specified claim Id or claim number.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimrecoveryservice__save.htm&amp;release=264.0.0&amp;type=5" title="Use this service to accept an input of a list of information, which is transformed to create and update records for the InsuranceClaimRecovery__c, an object that represents the recovery of funds for a claim.">save</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Accepts an input of a list of information, which is transformed to create and update records for the InsuranceClaimRecovery__c, an object that represents the recovery of funds for a claim.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsClaimService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">createUpdateClaim</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Creates or updates a claim.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimrecoveryservice__createupdateclaimrecoveries.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create or update records that represent a recovery of funds on an insurance claim.">createUpdateClaimRecoveries</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to create or update records that represent a recovery of funds on an insurance claim.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimrecoveryservice__getclaimrecoveries.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get a list of claim recoveries for a claim.">getClaimRecoveries</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to get a list of claim recoveries for a claim.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice__getrulelogs.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve rule logs for a claim, sorted by execution date in ascending order.">getRuleLogs</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Retrieves rule logs for a target quote, sorted by execution date in ascending order.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice__invokeproductrules.htm&amp;release=264.0.0&amp;type=5" title="Use this service in claim flows to invoke underwriting rules you've added to a product.">invokeProductRules</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Invokes a set of underwriting rules for a product.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice__invokerules.htm&amp;release=264.0.0&amp;type=5" title="Use this service to invoke state transition rules associated with a target state transition on a target claim. If the rules satisfy the transition criteria, this service executes actions associated with the transition, optionally logs the results of the rule executions, and transitions the target claim to the new state.">invokeRules</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Invokes state transition rules associated with a target state transition on a target claim.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice__verifycoverage.htm&amp;release=264.0.0&amp;type=5" title="Use this service to verify valid insurance coverage for a policyholder who is filing a claim.">verifyCoverage</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Verifies valid insurance coverage for a policyholder who is filing a claim.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsCommissionService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscommissionservice__adjust.htm&amp;release=264.0.0&amp;type=5" title="Use this service to adjust a Producer Commission amount.">adjust</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Adjusts a commission based on user inputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscommissionservice__calculate.htm&amp;release=264.0.0&amp;type=5" title="Use this service to calculate the commission for a producer.">calculate</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Calculates the commission for a producer.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsContractService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservice__createlargesizerenewquoteinbatch.htm&amp;release=264.0.0&amp;type=5" title="Use this service to allow for the control of how many Apex jobs to initiate, and the number of batches to run per Apex job, for contracts with a large number of root line items.">createLargeSizeRenewQuoteInBatch</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">This service allows for the control of how many Apex jobs to initiate, and the number of batches to run per Apex job, for contracts with a large number of root line items.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservice__createrenewquotesinbatch.htm&amp;release=264.0.0&amp;type=5" title="Use this service to allow you to control how many Apex jobs to initiate, and the number of batches to run per Apex job, for a large number of contract renewals.">createRenewQuotesInBatch</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">This service allows you to control how many Apex jobs to initiate, and the number of batches to run per Apex job, for a large number of contract renewals.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservice__createupdatecontract.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create or update a contract using the output of the InsQuoteService:getQuoteDetail service.">createUpdateContract</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Creates a contract or updates an existing contract.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservice__getcontractdetail.htm&amp;release=264.0.0&amp;type=5" title="Use this service to return a ProductJSON that you can use with the InsQuoteService:createUpdateQuote service to update the Contract JSON with, or to create a renewal quote with replacement products.">getContractDetail</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Calls a contract record.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservice__invokeproductrules.htm&amp;release=264.0.0&amp;type=5" title="Use this service in contract flows to invoke underwriting rules you've added to a product.">invokeProductRules</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Invokes a set of underwriting rules for a product.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsEnrollmentService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__enrollmembers.htm&amp;release=264.0.0&amp;type=5" title="Use this service to enroll census members into their selected plans.">enrollMembers</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">This service enrolls census members into their selected plans.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__enrollplans.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create policy (Asset or Insurance Policy) records for enrollee selected medical, dental, vision, and other plans.">enrollPlans</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Creates all policies for enrollment.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__findenrollees.htm&amp;release=264.0.0&amp;type=5" title="Use this service to allow a user to search for a list of enrolled clients.">findEnrollees</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Allows a user to search for a list of enrolled clients.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__geteligiblememberproducts.htm&amp;release=264.0.0&amp;type=5" title="Use this service&nbsp;to return eligible products for members of a census and groups them by type.">getEligibleMemberProducts</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">This service&nbsp;returns eligible products for members of a census and groups them by type.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__getenrolleepolicies.htm&amp;release=264.0.0&amp;type=5" title="Use this service to allow a user to search for the policies of a given set of enrolled clients.">getEnrolleePolicies</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">This service allows a user to search for the policies of given enrolled clients.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">&gt;getMemberEnrollments</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">This service retrieves current enrollments for a member so they can make benefit changes. It also takes one or more census member Ids and returns enrolled plans for the member and its dependents.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__getratedproducts.htm&amp;release=264.0.0&amp;type=5" title="Use the service to return a list of eligible products for a given enrollee and their dependents. The rate band prices for each product are displayed when the plan's rate type is Composite.">getRatedProducts</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Pulls contract-based eligible policies with prices for the active user.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__modifyenrollment.htm&amp;release=264.0.0&amp;type=5" title="Use this service to modify the enrollments, dependents, and coverages of each enrollment for input members. You can use this service to add new or remove existing plans or add or remove dependents.">modifyEnrollment</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">This service is used to modify the enrollments, dependents, and coverages of each enrollment for input members.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsFormularyService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insformularyservice__getlistofcovereddrugs.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get a list of brand name or generic drugs in a formulary that are part of a health plan.">getListOfCoveredDrugs</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to get a list of brand name or generic drugs in a formulary that are part of a health plan.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insformularyservice__getlistofdrugs.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get a list of drugs within their effective marketing dates.">getListOfDrugs</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to get a list of drugs within their effective marketing dates.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insformularyservice__getlistofplanmedicationprices.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get a list of prices for covered drugs within a provider network, including copay calculation.">getListOfPlanMedicationPrices</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to get a list of prices for covered drugs within a provider network, including copay calculation.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insformularyservice__getproducts.htm&amp;release=264.0.0&amp;type=5" title="One of the eligibility rules to retrieve health plans is to ensure that the plan covers the medications that the customer is taking. Use this service to facilitate the process to retrieve eligible products linked to Formularies, which contains medications (drugs) where the customer (accountId) medications are included.">getProducts</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to facilitate the process of retrieving eligible products linked to Formularies, which contains medications (<code>drugs</code>) where the customer (<code>accountId</code>) medications are included.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <strong>InsGroupClassService</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insgroupclassservicegetgroupclassesbyaccount.htm&amp;release=264.0.0&amp;type=5" title="Fetch the GroupClasses associated with the given AccountId.">getGroupClassByAccount</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">Fetches the Group Classes associated with the given <code>AccountId</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insgroupclassservice_getgroupclassesbycontract.htm&amp;release=264.0.0&amp;type=5" title="​Use this service to get a list of eligible plans with the contractId that’s provided as input, and a list of eligible plans for the GroupclassId that’s provided as input.​">getGroupClassesByContract</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">Use this service to get a list of eligible plans with the <code>contractId</code> that's provided as input, and a list of eligible plans for the GroupclassId that's provided as input.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsPolicyBillingService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicybillingservice__generatebillingaccountstatements.htm&amp;release=264.0.0&amp;type=5" title="Use this service to generate statements for accounts that contain policies with billing accounts that have Due Date = today.">generateBillingAccountStatements</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Generates billing statements for accounts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicybillingservice__generatedirectbillingstatements.htm&amp;release=264.0.0&amp;type=5" title="Use this service to generate statements for accounts containing policies with direct billing whose due date is equal to today's date plus ten (10) days.">generateDirectBillingStatements</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Generates statements for direct billing.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsPolicyRevenueScheduleService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyrevenuescheduleservice__cancelrevenueschedule.htm&amp;release=264.0.0&amp;type=5" title="When a policy is canceled, this service adjusts the revenue schedule to calculate revenue until the cancellation date.">cancelRevenueSchedule</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Adjusts the last revenue schedule line item, calculating revenue based on the cancellation date of the canceled policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyrevenuescheduleservice__createrevenueschedule.htm&amp;release=264.0.0&amp;type=5" title="This service creates a monthly revenue schedule for a policy, starting on the effective date of the policy and ending on the expiration date of the policy term.">createRevenueSchedule</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Creates a monthly revenue schedule for a policy, starting on the effective date of the policy and ending on the expiration date.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyrevenuescheduleservice__modifyrevenueschedule.htm&amp;release=264.0.0&amp;type=5" title="This service takes in the modifications done to the policy. Based on the changes to total policy premium and the modification date, it recalculates the revenue schedule to adjust the unpaid monthly premiums (unearned revenue).">modifyRevenueSchedule</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Takes in the modifications done to the policy. Based on the changes to total policy premium and the modification date, it recalculates the revenue schedule to adjust the monthly premiums (earned and unearned revenue).</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsPolicyTermsService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">getCurrentStanding</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Gets a list of amounts that represent the current standing of the policy terms associated with a policy or a claim.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsPolicyService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__calculatetaxesandfees.htm&amp;release=264.0.0&amp;type=5" title="Use this service to calculate and save taxes and fees on a target asset (policy).">calculateTaxesAndFees</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to calculate and save taxes and fees on a target asset (policy).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__cancelpolicy.htm&amp;release=264.0.0&amp;type=5" title="Use this service to cancel an existing insurance policy.">cancelPolicy</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Cancels a policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_createmultirootpolicy.htm&amp;release=264.0.0&amp;type=5" title="Use this service to issue a multi-root policy from a quote.">createMultiRootPolicy</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;" dir="ltr">Issues a multi-root policy from a quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_createmultirootpolicyversion.htm&amp;release=264.0.0&amp;type=5" title="Use this service to endorse a multi-root policy from an endorsed quote.">createMultiRootPolicyVersion</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;" dir="ltr">Endorses a multi-root policy from an endorsed quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createoutofsequencepolicyversion.htm&amp;release=264.0.0&amp;type=5" title="Use this service to initiate an out-of-sequence endorsement for a given policy.">createOutOfSequencePolicyVersion</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">Initiates an out-of-sequence endorsement for a given policy.</td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpolicyversion.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create a new version of an existing policy, while maintaining the existing policy record as-is.">createPolicyVersion</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Creates a new version of an existing policy, while leaving the original policy record as is.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpaymentschedule.htm&amp;release=264.0.0&amp;type=5" title="The InsPolicyService:createPaymentSchedule service creates a payment schedule (and optionally an initial payment transaction) for the target policy. This applies to Insurance Policy object only. The Policy (Asset) object is not supported.">createPaymentSchedule</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Creates a payment schedule for the policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_createreinstatementpolicy.htm&amp;release=264.0.0&amp;type=5" title="Use this service to reinstate a canceled policy.">createReinstatementPolicy</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Reinstates a canceled policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createrenewalpolicy.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create a renewal policy from an existing policy.">createRenewalPolicy</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Creates a renewal policy from an existing policy. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createrenewalquote.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create a renewal quote for an existing policy.">createRenewalQuote</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Creates a renewal quote for an existing policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createtransaction.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create a transaction on a target policy.">createTransaction</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Creates a new transaction for a policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createupdatepolicy.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create a new insurance policy or to update an existing policy with new information.">createUpdatePolicy</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Creates or updates a policy and its insured items.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpolicyterms.htm&amp;release=264.0.0&amp;type=5" title="Create policy terms in the AssetTerm__c or InsurancePolicyTerm__c (for Salesforce FSC) object for all the power attributes at the Policy and PolicyCoverage level. A power attribute is an attribute that has an attribute class, attribute scope, applicable item, and applicable actions.">createPolicyTerms</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Creates policy terms in the <strong class="uicontrol">AssetTerm__c</strong> object for all the power attributes at the Asset and AssetCoverage level.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getinsureditems.htm&amp;release=264.0.0&amp;type=5" title="Use this service to find and return insured items and insured parties from a policy (asset).">getInsuredItems</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Gets insured items from a policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getmodifiedpolicy.htm&amp;release=264.0.0&amp;type=5" title="Use this service when a user makes changes to the insured items or insured parties in an existing policy. The service takes the changes the user makes and returns modified policy data, including the recalculated price.">getModifiedPolicy</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Gets the policy as it has been modified by user inputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_getoutofsequenceendorsementstatus.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve the current status of the OutOfSequenceEndorsement async job. The service accepts jobId, policyId, or referencePolicyNumber as an input to fetch the out-of-sequence endorsement operation status.">getOutOfSequenceEndorsementStatus</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">Retrieves the current status of the OutOfSequenceEndorsement async job.</td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getpaymentschedule.htm&amp;release=264.0.0&amp;type=5" title="The InsPolicyService:getPaymentSchedule service returns the payment schedule of the InsurancePolicy. The Policy (Asset) object is not supported.">getPaymentSchedule</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Retrieves the payment schedule.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_getpolicyasyncjobstatus.htm&amp;release=264.0.0&amp;type=5" title="Use this service to fetch the status of the asynchronous batch job.">getPolicyAsyncJobStatus</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p dir="ltr">Fetches the status of the asynchronous batch job.</p>
              <p style="margin-bottom:0;">.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getpolicydetails.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get the coverages, insured items, pricing, and other information for an existing insurance policy, including optional coverages that weren't selected.">getPolicyDetails</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Gets the policy (asset) object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getpolicyversions.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve the different versions of a policy. The service returns a list of policies with high level fields determined by the Policy field set PolicyCompareHeader.">getPolicyVersions</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Retrieves the different versions of a policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getrulelogs.htm&amp;release=264.0.0&amp;type=5" title="This service retrieves rule logs for a target policy, sorted by execution date in ascending order.">getRuleLogs</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Retrieves rule logs for a target policy, sorted by execution date in ascending order.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__initiatelapsegraceperiod.htm&amp;release=264.0.0&amp;type=5" title="This service initiates a grace period on a policy, lapses a policy, or does nothing to a policy, depending on factors of the policy.">initiateLapseGracePeriod</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Initiates a grace period after a policy lapses, but before it gets canceled.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__invokeproductrules.htm&amp;release=264.0.0&amp;type=5" title="Use this service with a policy to invoke underwriting rules you've added to a product.">invokeProductRules</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Invokes a set of underwriting rules for a product.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__modifypaymentschedule.htm&amp;release=264.0.0&amp;type=5" title="Use this service to modify an existing payment schedule based on a new Premium Frequency.">modifyPaymentSchedule</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Modifies the payment schedule of this policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__preparetocancelpolicy.htm&amp;release=264.0.0&amp;type=5" title="Use this service to calculate the premium price difference before canceling a policy. The service prorates the premium, fee, and tax amounts, and calculates the premium, fee, and tax refund.">prepareToCancelPolicy</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Calculates the difference between the original premium and the premium up to the cancellation date.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__preparetorenewpolicy.htm&amp;release=264.0.0&amp;type=5" title="Use this service to calculate the amount required for renewing an existing policy. This service returns renewal premium, taxes, and fees, or the renewal policy JSON without creating a policy.">prepareToRenewPolicy</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Calculates the amount required for renewing an existing policy. This service returns renewal premium, taxes, and fees, or the renewal policy JSON without creating a policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__removeinsureditem.htm&amp;release=264.0.0&amp;type=5" title="Use this service to remove an insured item from an existing policy.">removeInsuredItem</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Removes an insured item from a policy record.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__renewpoliciesinbatch.htm&amp;release=264.0.0&amp;type=5" title="Use this service to control the number of Apex jobs to initiate, and the number of batches to run per Apex job, for a large number of policy renewals.">renewPoliciesInBatch</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Controls the number of Apex jobs to initiate, and the number of batches to run per Apex job, for a large number of policy renewals.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__verifycoverage.htm&amp;release=264.0.0&amp;type=5" title="Use this service to verify valid insurance coverage for a policyholder who is filing a claim.">verifyCoverage</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Verifies that an insurance policy includes coverage on the date the claim is filed for properties and injuries claimed.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <strong>InsProductAsyncService</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductasyncratingservicefetchproductsprice.htm&amp;release=264.0.0&amp;type=5" title="Use this service to fetch asynchronous rating results.">fetchProductsPrice</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">Fetches asynchronous rating results.</td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductasyncratingservicefetchrepriceproductprice.htm&amp;release=264.0.0&amp;type=5" title="Use this service to fetch asynchronous rating results for a reprice product request.">fetchRepriceProductPrice</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">Fetches asynchronous rating results for a reprice product request.</td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductasyncratingservicerepriceproduct.htm&amp;release=264.0.0&amp;type=5" title="Asynchronously recalculate the price of a product based on selectedProduct JSON and userInput.">repriceProduct</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">Asynchronously recalculates the price of a product based on <code>selectedProduct</code> JSON and <code>userInput</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductasyncratingservicestartasyncrating.htm&amp;release=264.0.0&amp;type=5" title="Asynchronously calculate product prices based on a list of product IDs.">startAsyncRating</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">Asynchronously calculates product prices based on a list of product IDs.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsProductJSONService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductjsonservice__getattributes.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get the attributes nodes of the ProductJSON.">getAttributes</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Gets the attributes from a specified product JSON.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductjsonservice__getcoveragechanges.htm&amp;release=264.0.0&amp;type=5" title="Use this service for renewals, to get the coverage changes between two product JSONs. You can use the resulting difference map for display in the UI, or in a generated document.">getCoverageChanges</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service for renewals, to get the coverage changes between two product JSONs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductjsonservice__getcoverages.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get one or more coverages from a Product JSON using product codes.">getCoverages</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Gets the coverages from a specified product JSON.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductjsonservice__trimoffattributecategory.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get a product JSON that does not include attribute categories, but does include attribute selected values, attribute rules, and attribute value rules.">trimOffAttributeCategory</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Makes the product JSON smaller by removing the attribute categories. Leaves attribute values in place.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductjsonservice__updateuservalues.htm&amp;release=264.0.0&amp;type=5" title="Use this service to update the userValues of specified attributes in a product JSON, based on changes a user has made. You can also use this service to update where the JSON node is in the hierarchy.">updateUserValues</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to update the <code>userValues </code>of specified attributes in a product JSON, based on changes a user has made.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsProductReportService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductreportservice__getreportdata.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve all product fields and attributes for a given set of IDs and field sets, including all child products and their attributes.">getReportData</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Retrieves all product fields and attributes for a given set of Ids and field sets.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsProductService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__cloneproduct.htm&amp;release=264.0.0&amp;type=5" title="Use this service to clone a product.">cloneProduct</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Clones a product.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__geteligibleproducts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to find and return a list of products that match the criteria you specify.">getEligibleProducts</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to find and return a list of products that match the criteria you specify.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getcoverages.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get all the coverages for a product spec.">getCoverages</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to get all the coverages for a product spec.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedgroupproducts.htm&amp;release=264.0.0&amp;type=5" title="This service is used only with small group products that use a census. The service allows the products to be kept with the product service.">getRatedGroupProducts</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Used only with group products that use census, which allows the products to be kept with the product service.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.">getRatedProducts</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Queries for eligibility products, runs through the calculation procedure, and returns a price and coverages.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__repriceproduct.htm&amp;release=264.0.0&amp;type=5" title="Use this service to price one product using the rating procedure attached to that product. This service is usually called when a user selects a product and customizes its coverage.">repriceProduct</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Updates pricing based on changes in user values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__runrules.htm&amp;release=264.0.0&amp;type=5" title="Use this service to run rules on a product without repricing that product.">runRules</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Runs rules on a product without repricing that product.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p>
                <strong>InsProviderNetworkService</strong>
              </p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png" alt="Important"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span>
                    <p>These services are retired from Vlocity Health and Vlocity Insurance Winter '22 release:</p>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insprovidernetworkservice__clonenetwork.htm&amp;release=264.0.0&amp;type=5" title="Use this service in an OmniScript to clone a Provider Network.">cloneNetwork</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service in an OmniScript to clone a Provider Network.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insprovidernetworkservice__getproviders.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get a list of Providers and Provider Networks, based on the contact name, postal code, or profile attributes.">getProviders</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to get a list of Providers and Provider Networks, based on contact name, postal code, or profile attributes.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insprovidernetworkservice__getprovidersbyarea.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get all providers and their networks for a given geographical location. This service returns both individual and organizational providers along with the networks they are a member of, by using state and postalCode as inputs.">getProvidersByArea</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to retrieve all providers and their networks for a given geographical location. Both individual and organizational providers are returned along with the networks they are a member of, by using <code>state</code> and <code>postalCode</code> as inputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insprovidernetworkservice__getprovidersbynameornpi.htm&amp;release=264.0.0&amp;type=5" title="Use this service to allow users to search for Providers using a search key.">getProvidersByNameOrNPI</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">This service allows users to search for providers using a search key.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insprovidernetworkservice__getprovidersdetail.htm&amp;release=264.0.0&amp;type=5" title="This service allows you to retrieve Provider information, including group affiliations and locations.">getProvidersDetail</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">This service allows user to retrieve provider information including its group affiliations and locations.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsQuoteService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__addinsureditem.htm&amp;release=264.0.0&amp;type=5" title="Use this service to add insured items to quotes.">addInsuredItem</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to add insured items to quotes.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__calculatetaxesandfees.htm&amp;release=264.0.0&amp;type=5" title="Use this service to calculate and save taxes and fees on a target quote.">calculateTaxesAndFees</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to calculate and save taxes and fees on a target quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__clonequote.htm&amp;release=264.0.0&amp;type=5" title="Use this service to clone a quote.">cloneQuote</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to clone a quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice_createendorsementquote.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create an endorsement quote with quote line items for single-root and multi-root policies.">createEndorsementQuote</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;" dir="ltr">Creates an endorsement quote with quote line items for single-root and
                multi-root policies. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__createupdatequote.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create a quote for new business, update an existing quote with new information, or create an endorsement quote. For updates, the quoteId of the quote to be updated must be included in the remote options.">createUpdateQuote</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to create a quote for an insurance policy, or update an existing quote with new information.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__createupdatequotefromexternal.htm&amp;release=264.0.0&amp;type=5" title="Creates a quote or updates an existing quote with new information through an inbound API call from an external system.">createUpdateQuoteFromExternal</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to create a quote or update an existing quote with new information through an inbound API call from an external system.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getaccountquotes.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve quote records associated with an accountId.">getAccountQuotes</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to retrieve quote records associated with an <code>accountId</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getplanspecs.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get all the quote line items (that is to say, the plan specs) associated with a specific product.">getPlanSpecs</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to get all the quote line items (that is to say, the plan specs) associated with a specific product.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getproductspecs.htm&amp;release=264.0.0&amp;type=5" title="Use this service in an OmniScript to get a list of specific product specs used in a quote, at the Quote Line Item level, and which includes product information.">getProductSpecs</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service in an OmniScript to get a list of specific product specs used in a quote, at the QuoteLineItem level, and which includes product information.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice_getrulelogs.htm&amp;release=264.0.0&amp;type=5" title="This service retrieves rule logs for a target quote, sorted by execution date in ascending order.">getRuleLogs</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to retrieve rule logs for a target quote, sorted by execution date in ascending order.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getquotedetail.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get all of the quote details as JSON.">getQuoteDetail</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to get all the quote details in a JSON.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getquoteversions.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve different versions of a quote based on its Opportunity Id, and then return a list of quotes based on the Quote field set QuoteCompareHeader.">getQuoteVersions</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to retrieve different versions of a quote based on its Opportunity Id, and then returns a list of quotes based on the Quote field set <strong class="uicontrol">QuoteCompareHeader</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__invokeproductrules.htm&amp;release=264.0.0&amp;type=5" title="Use this service in quote flows to invoke underwriting rules you've added to a product.">invokeProductRules</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service in quote flows to invoke underwriting rules you've added to a product.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__invokerules.htm&amp;release=264.0.0&amp;type=5" title="Use this service to Invoke state transition rules associated with a target state transition on a target quote.">invokeRules</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to invoke state transition rules associated with a target state transition on a target quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservicepricelargegrouprootitems.htm&amp;release=264.0.0&amp;type=5" title="This service calculates the price, and optionally taxes and fees, for a specific root item or all root items for a large group quote.">priceLargeGroupRootItems</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">Calculates the price, and optionally taxes and fees, for a specific root item or all root items for a large group quote.</td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__pricerootitem.htm&amp;release=264.0.0&amp;type=5" title="Use this service to calculate the price (and optionally, taxes and fees) for a target root item and its children under a Quote.">priceRootItem</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Calculates the price for a target root item and its children in a quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__recalculaterollupformulas.htm&amp;release=264.0.0&amp;type=5" title="Use this service to sum the price at the child or grandchild quote line item level and recalculates it to the parent quote line item level.">recalculateRollupFormulas</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">This service sums the price at the child or grandchild quote line item level and recalculates it to the parent quote line item level.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__removecoverage.htm&amp;release=264.0.0&amp;type=5" title="Use this service in an OmniScript to remove a specified coverage, as per the product code, from the quote. You can use this service on multiple plans.">removeCoverage</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service in an OmniScript to remove a specified coverage, as per the product code, from the quote. Can be used on multiple plans.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__updatequoteline.htm&amp;release=264.0.0&amp;type=5" title="Use this service to update items on the quote.">updateQuoteLine</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to update items on the quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__updatequoteplans.htm&amp;release=264.0.0&amp;type=5" title="Use this service in an OmniScript to add, update, or upsert (add and update) either coverages or attributes for one or more Group Benefit plans across a quote. This service is designed to process only coverages under root products.">updateQuotePlans</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service in an OmniScript to add, update, or upsert (add and update) either coverages or attributes for one or more plans across a quote.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsScheduledAutomatedTransitionService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insscheduledautomatedtransitionservice__scheduleautomatedtransition.htm&amp;release=264.0.0&amp;type=5" title="Use this service to automate the state transition by scheduling an object state transition, from an origin state to a target state (Vlocity States), using hourly, daily, or weekly patterns.">scheduleAutomatedTransition</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to automate the transition by scheduling an object state transition, from an origin state to a target state (Vlocity States), using hourly, daily, or weekly patterns.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>StateRuleService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_stateruleservice__invokerules.htm&amp;release=264.0.0&amp;type=5" title="Use this service to invoke state transition rules associated with a target state transition on a target object. If the rules satisfy the transition criteria, this service executes actions associated with the transition, optionally logs the results of the rule executions, and transitions the target object to the new state.">invokeRules</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Invokes state transition rules associated with a target state transition on a target object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_stateruleservice__getrulelogs.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve rule logs for a target object, sorted by execution date in ascending order.">getRuleLogs</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Retrieves rule logs for a target object, sorted by execution date in ascending order.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_stateruleservice__gettransitionstates.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get default transition states, the To state of each from state transition, the current state, and the last default state for the target object.">getTransitionStates</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Gets default transition states, the <strong class="uicontrol">To</strong> state of each from state transition, the current state, and the last default state for the target object.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsTrailingDocumentService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_instrailingdocumentservice__uploadcontentdocuments.htm&amp;release=264.0.0&amp;type=5" title="Add this service as remote properties within File and Image inputs to upload documents that satisfy requirements set up as placeholders for specific objects.">uploadContentDocuments</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Add this service as remote properties within File and Image inputs to upload documents that satisfy requirements set up as placeholders for specific objects.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsurancePolicyTransactionService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insurancepolicytransactionservice_reversetransaction.htm&amp;release=264.0.0&amp;type=5" title="Use this service to reverse an insurance policy transaction.">reverseTransaction</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Reverses an insurance policy transaction</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e116 d29565e122 ">
              <p style="margin-bottom:0;">
                <strong>InsVlocityActionService</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insvlocityactionservice_assignrecordtoqueue.htm&amp;release=264.0.0&amp;type=5" title="Use this service to assign a record to a specified Salesforce queue.">assignRecordToQueue</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to assign a record to the specified Salesforce queue.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e116 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insvlocityactionservice_notifyapplicant.htm&amp;release=264.0.0&amp;type=5" title="Use this service to send an email notification to applicants.">notifyApplicant</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e122 ">
              <p style="margin-bottom:0;">Use this service to send an email notification to applicants. This service is used in Vlocity State Model workflows when the Vlocity Actions are configured.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Group Benefits Standard Service Listing by Class

These services apply to group benefits in the Salesforce data model.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29565e3937">
              <p style="margin-bottom:0;">Classes/Methods</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29565e3943">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="insurance_insurance_and_health_insurance_services_catalog__row-inscensusservicestd">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e3937 d29565e3943 ">
              <p style="margin-bottom:0;">
                <strong>InsCensusServiceStd</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__addmembers.htm&amp;release=264.0.0&amp;type=5" title="Use this service to add group census members to a group census using an input JSON.">addMembers</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">
              <p style="margin-bottom:0;">Use this service to add group census members to a group census using an input JSON. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__addplanselections.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create GroupCensusMemberPlan records for existing GroupCensusMember records. It uses the ContractGroupPlans specified in the input JSON for adding plans to each GroupCensusMember. The service also accepts optional coverages per member such that primary members and dependents can be enrolled into different coverages under the same plan.">addPlanSelections</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">
              <p style="margin-bottom:0;">Use this service to create <code>GroupCensusMemberPlan</code> records for existing <code>GroupCensusMember</code> records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__createcontacts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create Contacts for census members.">createContacts</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">
              <p style="margin-bottom:0;">Use this service to create Contacts for census members.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__createaccounts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create Person Accounts for the members in the given census. It also updates the existing person accounts using the duplicateKeys parameter.">createUpdateAccounts</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">
              <p style="margin-bottom:0;">Use this service to create Person Accounts for the members in the given census. It also updates the existing person accounts using the <code>duplicateKeys</code> parameter.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestddeleteallmembers.htm&amp;release=264.0.0&amp;type=5" title="Use this service to delete all group census members of the group census passed as input into the service. This service supports small and medium groups with a maximum of 1,000 members (including primary members and dependents). The maximum number of records an org can have in the Group Census Member entity is 150,000.">deleteAllMembers</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">Deletes all group census members of the group census passed as input into the service.</td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__deletemembers.htm&amp;release=264.0.0&amp;type=5" title="Use this service to delete the group census members.">deleteMembers</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">
              <p style="margin-bottom:0;">Use this service to delete the group census members.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__deletememberswithplans.htm&amp;release=264.0.0&amp;type=5" title="Use this service to delete the group census members and the associated plans.">deleteMembersWithPlans</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">
              <p style="margin-bottom:0;">Use this service to delete the group census members and the associated plans.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestdfindaccounts.htm&amp;release=264.0.0&amp;type=5" title="Search for existing person accounts by first name, last name, and email, or by a search key and group account.">findAccounts</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">Searches for existing person accounts by first name, last name, and email, or by a search key and group account.</td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestdfindcontacts.htm&amp;release=264.0.0&amp;type=5" title="Search for existing contacts by first name, last name, and email, or by a search key and group account.">findContacts</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">Searches for existing contacts by first name, last name, and email, or by a search key and group account. </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__getfields.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve field definitions and field API names for group census members and group census member plans.">getFields</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">
              <p style="margin-bottom:0;">Use this service to retrieve field definitions and field API names for group census members and group census member plans.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__getmembers.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve the members of a census from the GroupCensusMember. It also retrieves the headers based on the fieldsetName.">getMembers</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">
              <p style="margin-bottom:0;">Use this service to retrieve the members of a census from the <code>GroupCensusMember</code>. It also retrieves the headers based on the <code>fieldsetName</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__getmemberswithplans.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve the list of census members for a given censusId. Corresponding to these census members, the service retrieves the ContractGroupPlanIds from GroupCensusMemberPlan. The service also retrieves headers based on the fieldsetName and planFieldsetName.">getMembersWithPlans</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">
              <p style="margin-bottom:0;">Use this service to retrieve the list of census members for a given <code>censusId</code>. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__setcensusratingfacts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to set AttributeSelectedValues on the GroupCensus record based on the rating fact passed to the service.">setCensusRatingFacts</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">
              <p style="margin-bottom:0;">Use this service to set <code>AttributeSelectedValues</code> on the <code>GroupCensus</code> record based on the rating fact passed to the service. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__setmemberratingfacts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to set AttributeSelectedValues on the GroupCensusMember records based on the rating fact passed to the service.">setMemberRatingFacts</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">
              <p style="margin-bottom:0;">Use this service to set <code>AttributeSelectedValues</code> on the <code>GroupCensusMember</code> records based on the rating fact passed to the service.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__updatemembers.htm&amp;release=264.0.0&amp;type=5" title="Use this service to update the values of existing members in a census.">updateMembers</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">
              <p style="margin-bottom:0;">Use this service to update the values of existing members in a census.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__updatememberswithplans.htm&amp;release=264.0.0&amp;type=5" title="Use this service to populate a group census with primary members, their dependents, and their pre-enrolled plan. This service updates existing GroupCensusMember by memberKey and creates GroupCensusMemberPlan records for existing GroupCensusMember records. It uses the ContractGroupPlans specified in the input JSON to update plans for each GroupCensusMember.">updateMembersWithPlans</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">
              <p style="margin-bottom:0;">Use this service to populate a group census with primary members, their dependents, and their pre-enrolled plan.</p>
            </td>

          </tr>
          <tr class="" id="insurance_insurance_and_health_insurance_services_catalog__row-inscontractservicestd">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e3937 d29565e3943 ">
              <p style="margin-bottom:0;">
                <strong>InsContractServiceStd</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservicestd__createupdatecontract.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create or update a contract for the given quote. ​">createUpdateContract</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">
              <p style="margin-bottom:0;">Use this service to create or update a contract for the given quote. ​ </p>
            </td>

          </tr>
          <tr class="" id="insurance_insurance_and_health_insurance_services_catalog__row-insenrollmentservicestd">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29565e3937 d29565e3943 ">
              <p style="margin-bottom:0;">
                <strong>InsEnrollmentServiceStd</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd_enrollfamily.htm&amp;release=264.0.0&amp;type=5" title="​Use this service to enroll one family within one root plan that includes a primary member and associated dependents with coverages.">enrollFamily</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">Use this service to enroll one family within one root plan that includes a primary member and associated dependents with coverages.</td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd__enrollmembers.htm&amp;release=264.0.0&amp;type=5" title="Use this service to enroll census members into their selected plans.">enrollMembers</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">
              <p style="margin-bottom:0;">Use this service to enroll census members into their selected plans.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestdenrollmembersasync.htm&amp;release=264.0.0&amp;type=5" title="Use this service to enroll large groups of members.">enrollMembersAsync</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">Enrolls large groups of members.</td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestdenrollnewhires.htm&amp;release=264.0.0&amp;type=5" title="Enroll new census members into their selected plans in the middle of a contract term.">enrollNewHires</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">Enrolls new census members into their selected plans in the middle of a contract term.</td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd__enrollplans.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create insurance policy (InsurancePolicy) records for member's selected medical, dental, vision, and other plans.">enrollPlans</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">
              <p style="margin-bottom:0;">Use this service to create insurance policy (<code>InsurancePolicy</code>) records for member's selected medical, dental, vision, and other plans.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicegetmemberenrollmentsstd_632876.htm&amp;release=264.0.0&amp;type=5" title="Use this service to retrieve current enrollments for a member. This service takes one or more census member Ids and returns enrolled plans for the member and associated dependents.">getMemberEnrollments</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">
              <p style="margin-bottom:0;">Use this service to retrieve current enrollments for a member. This service takes one or more census member Ids and returns enrolled plans for the member and associated dependents.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestdgetpolicydetails.htm&amp;release=264.0.0&amp;type=5" title="Retrieve Insurance Policy records for Primary Group Census Members.">getPolicyDetails</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">Retrieves Insurance Policy records for Primary Group Census Members.</td>

          </tr>
          <tr class="">
            <td data-label="Classes/Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3937 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd_getratedgroupproducts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to calculate price to opt for a root plan with coverages for a family. The service also provides employee and employer contributions for a policy before enrollment, and supports proration for new hires.">getRatedGroupProducts</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29565e3943 ">Use this service to calculate price to opt for a root plan with coverages for a family. The service also provides employee and employer contributions for a policy before enrollment, and supports proration for new hires.</td>

          </tr>
        </tbody>
      </table>

- **[ActionListService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_actionlistservice_methods.htm&release=264.0.0&type=5)**  
    This is the available ActionListService method.
- **[HealthFeeScheduleDataService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_healthfeescheduledataservice_methods.htm&release=264.0.0&type=5)**  
    These are the available HealthFeeScheduleDataService methods.
- **[InsAsyncBulkService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_insasyncbulkservice_methods.htm&release=264.0.0&type=5)**  
    These are the available InsAsyncBulkService methods.
- **[InsCensusService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice_methods.htm&release=264.0.0&type=5)**  
    These are the available InsCensusService methods.
- **[InsCensusServiceStd Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd_methods.htm&release=264.0.0&type=5)**  
    These are the available InsCensusServiceStd methods.
- **[InsClaimCoverageService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimcoverageservice_methods.htm&release=264.0.0&type=5)**  
    Create coverages, update coverages, and run state transition rules when creating coverages with the help of the claim coverage service methods.
- **[InsClaimItemService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice_methods.htm&release=264.0.0&type=5)**  
    Manage claim line items, calculate coverages, process and cancel payments, and gather information about parties on a claim with the help of the claim item service methods. If you use a payment authorization workflow, use a service method to verify a team member's authority to pay or approve a financial amount.
- **[InsClaimRecoveryService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimrecoveryservice_methods.htm&release=264.0.0&type=5)**  
    Get a list of claim recoveries and update the records that represent the recovery of funds for a claim with the help of the claim recovery service methods.
- **[InsClaimService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice_methods.htm&release=264.0.0&type=5)**  
    Create and update claims, verify coverages, recover funds on claims, and run underwriting and state transition rules with the help of the claim service methods.
- **[InsCommissionService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_inscommissionservice_methods.htm&release=264.0.0&type=5)**  
    These are the available InsCommissionService methods.
- **[InsContractService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservice_methods.htm&release=264.0.0&type=5)**  
    These are the available InsContractService methods.
- **[InsContractServiceStd Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservicestd_methods.htm&release=264.0.0&type=5)**  
    These are the available InsContractServiceStd methods.
- **[InsEnrollmentService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice_methods.htm&release=264.0.0&type=5)**  
    These are the available InsEnrollmentService methods.
- **[InsEnrollmentServiceStd Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd_methods.htm&release=264.0.0&type=5)**  
    These are the available InsEnrollmentServiceStd methods.
- **[InsFormularyService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_insformularyservice_methods.htm&release=264.0.0&type=5)**  
    These are the available InsFormularyService methods.
- **[InsGroupClassService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_insgroupclassservice_methods.htm&release=264.0.0&type=5)**  
    These the available InsGroupClassService methods.
- **[InsPolicyBillingService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicybillingservice_methods.htm&release=264.0.0&type=5)**  
    These are the available InsPolicyBillingService methods.
- **[InsPolicyRevenueScheduleService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyrevenuescheduleservice_methods.htm&release=264.0.0&type=5)**  
    These are the available InsPolicyRevenueScheduleService methods.
- **[InsPolicyService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_methods.htm&release=264.0.0&type=5)**  
    These are the available InsPolicyService methods.
- **[InsPolicyTermsService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicytermsservice_methods.htm&release=264.0.0&type=5)**  
    Track the financial status of policy terms for claims with the help of the policy term service methods.
- **[InsProductAsyncRatingService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductasyncratingservice_methods.htm&release=264.0.0&type=5)**  
    These are the available InsProductAsyncRatingService methods.
- **[InsProductJSONService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductjsonservice_methods.htm&release=264.0.0&type=5)**  
    These are the available InsProductJSONService methods.
- **[InsProductReportService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductreportservice_methods.htm&release=264.0.0&type=5)**  
    These are the available InsProductReportService methods.
- **[InsProductService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice_methods.htm&release=264.0.0&type=5)**  
    These are the InsProductService methods.
- **[InsProviderNetworkService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_insprovidernetworkservice_methods.htm&release=264.0.0&type=5)**  
    These are the available InsProviderNetworkService methods.
- **[InsQuoteService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice_methods.htm&release=264.0.0&type=5)**  
    These are the available InsQuoteService methods.
- **[InsScheduledAutomatedTransitionService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_insscheduledautomatedtransitionservice_methods.htm&release=264.0.0&type=5)**  
    These are the available InsScheduledAutomatedTransitionService methods.
- **[StateRuleService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_stateruleservice_methods.htm&release=264.0.0&type=5)**  
    These are the available StateRuleService methods.
- **[InsTrailingDocumentService:uploadContentDocuments](https://help.salesforce.com/s/articleView?id=ind.insurance_instrailingdocumentservice__uploadcontentdocuments.htm&release=264.0.0&type=5)**  
    Add this service as remote properties within File and Image inputs to upload documents that satisfy requirements set up as placeholders for specific objects.
- **[InsurancePolicyTransactionService Methods](https://help.salesforce.com/s/articleView?id=ind.insurance_insurancepolicytransactionservice_methods.htm&release=264.0.0&type=5)**  
    These are the available InsurancePolicyTransactionService methods.
- **[InsVlocityActionService](https://help.salesforce.com/s/articleView?id=ind.insurance_insvlocityactionservice.htm&release=264.0.0&type=5)**  
    These are the available InsVlocityActionService methods.