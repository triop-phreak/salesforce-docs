---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fe240d6b1cee2876afe0a08beffb707706a6d2da66155ecf9154421353d9469
title: Group Benefits Flow Overview in the Salesforce Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_flow_overview_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_flow_overview_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98e460cb5b14ab67329595d701d927b0a0d4b6f6a26e64ef29db2c617ed51067
description: A well-designed group benefit gives group members and their dependents cost-effective insurance coverages, and gives employers a way to attract and retain talent. You bring group benefits to life with end-to-end processes that support quoting, contracts, and enrollments. Use Digital Insurance Platform tools to design a flow that smoothly ushers administrators, brokers, group members, and policyholders through each task.
products:
  - Insurance
release: "264"
---
# Group Benefits Flow Overview in the Salesforce Data Model

A well-designed group benefit gives group members and their dependents cost-effective insurance coverages, and gives employers a way to attract and retain talent. You bring group benefits to life with end-to-end processes that support quoting, contracts, and enrollments. Use Digital Insurance Platform tools to design a flow that smoothly ushers administrators, brokers, group members, and policyholders through each task.

![Arrow that shows Quote, Contract, and Enroll as numbered tasks](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/q/quote_contract_enroll.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)

Tip

Trying to figure out which data model to use? The Salesforce data model is the digital insurance platform of choice. It uses harmonized services that integrate seamlessly into the Salesforce Customer 360 platform. If you’re an existing customer who uses the package data model, plan to harmonize your data soon. To benefit from new and enhanced features in the future, you must move to the Salesforce data model.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d258804e53">
            <p style="margin-bottom:0;">What</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d258804e59">
            <p style="margin-bottom:0;">Why</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d258804e65">How</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="What" class="slds-cell-wrap" style="vertical-align:top;" headers="d258804e53 ">
            <p style="margin-bottom:0;">1. </p>
          </td>

          <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d258804e59 ">
            <p>To estimate how much a policy would cost, you use a quote. The building blocks of the quote are: </p>
            <ul>
              <li>
                <p>Products offered by the provider.</p>
              </li>

              <li>
                <p>Census information supplied by the customer.</p>
              </li>

            </ul>
          </td>

          <td data-label="How" class="slds-cell-wrap" style="vertical-align:top;" headers="d258804e65 ">
            <p>Group Benefits solutions are fully customizable, but to get grounded in a typical setup, learn about services commonly used for quoting in the Salesforce data model.</p>
            <p>InsProductService:
            </p>
            <ul>
              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.">getRatedProducts</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedgroupproducts.htm&amp;release=264.0.0&amp;type=5" title="This service is used only with small group products that use a census. The service allows the products to be kept with the product service.">getRatedGroupProducts</a>
                </p>
              </li>

            </ul>
            <p>InsCensusServiceStd:
            </p>
            <ul>
              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__setmemberratingfacts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to set AttributeSelectedValues on the GroupCensusMember records based on the rating fact passed to the service.">setMemberRatingFacts</a>
                </p>
              </li>

            </ul>
            <p>InsContractServiceStd:
            </p>
            <ul>
              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservicestd__createupdatecontract.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create or update a contract for the given quote. ​">createUpdateContract</a>
                </p>
              </li>

            </ul>
            <p>InsEnrollmentServiceStd:
            </p>
            <ul>
              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd__enrollplans.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create insurance policy (InsurancePolicy) records for member's selected medical, dental, vision, and other plans.">enrollPlans</a>
                </p>
              </li>

            </ul>
            <p>InsQuoteService:
            </p>
            <ul>
              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__createupdatequote.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create a quote for new business, update an existing quote with new information, or create an endorsement quote. For updates, the quoteId of the quote to be updated must be included in the remote options.">createUpdateQuote</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getquotedetail.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get all of the quote details as JSON.">getQuoteDetail</a>
                </p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="What" class="slds-cell-wrap" style="vertical-align:top;" headers="d258804e53 ">
            <p style="margin-bottom:0;">2. Contract </p>
          </td>

          <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d258804e59 ">
            <p style="margin-bottom:0;">Automating contract creation gets you contracts faster with fewer errors. </p>
          </td>

          <td data-label="How" class="slds-cell-wrap" style="vertical-align:top;" headers="d258804e65 ">
            <p style="margin-bottom:0;">Create a customized solution to build a contract directly from a quote. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="What" class="slds-cell-wrap" style="vertical-align:top;" headers="d258804e53 ">
            <p style="margin-bottom:0;">3.
            </p>
          </td>

          <td data-label="Why" class="slds-cell-wrap" style="vertical-align:top;" headers="d258804e59 ">
            <p style="margin-bottom:0;">Enroll groups of individual members in new or existing plans, and allow members to make benefit changes. </p>
          </td>

          <td data-label="How" class="slds-cell-wrap" style="vertical-align:top;" headers="d258804e65 ">
            <p>Tight integration between enrollment and census features lets you:
            </p>
            <ul>
              <li>
                <p>Upload a census. </p>
              </li>

              <li>
                <p>Create contact records for the census members.</p>
              </li>

              <li>
                <p>Enroll members into plans.</p>
              </li>

            </ul>
            <p>Learn about services commonly used for enrollment in the Salesforce data model.</p>
            <p>InsCensusServiceStd:
            </p>
            <ul>
              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__setmemberratingfacts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to set AttributeSelectedValues on the GroupCensusMember records based on the rating fact passed to the service.">setMemberRatingFacts</a>
                </p>
              </li>

              <li>
                <p><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__createaccounts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create Person Accounts for the members in the given census. It also updates the existing person accounts using the duplicateKeys parameter.">createUpdateAccounts</a> or <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__createcontacts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create Contacts for census members.">createContacts</a>
                </p>
              </li>

            </ul>
            <p>InsEnrollmentServiceStd:
            </p>
            <ul>
              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd__enrollmembers.htm&amp;release=264.0.0&amp;type=5" title="Use this service to enroll census members into their selected plans.">enrollMembers</a>
                </p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>