---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38180e254ca9d38ea03ff2750a8886896f781e706e6d0da099e6268a4ae31fec
title: Insurance and Financial Services Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_data_models_vlocity_insurance_and_financial_services_data_model_667142.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_data_models_vlocity_insurance_and_financial_services_data_model_667142.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f65e593baee309365f0f67125d8d0559b7fdb98d66ddfbd905308d6143d12ae
description: The Industries Insurance and Financial Services data model is a comprehensive data model covering everything needed to address the complexities and challenges faced by cloud based insurance and financial services systems across all insurance markets. The model covers concepts including customer management, producer management, insurance product management, policy rating and quoting, policy issuance and administration, claims management, and much more. The Insurance and Financial Services data model is a 100% additive extension of the standard Salesforce data model and is designed to work with Salesforce Financial Services Cloud. Each ERD page in this section illustrates the important entities, relationships, and extensions to the Salesforce object model. For a list of the data, system, and integration objects for the Insurance and Financial Services data model, see the object list below. To understand the notation used in these diagrams, see About Entity Relationship Diagram Notation.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Insurance and Financial Services Data Model

The Industries Insurance and Financial Services data model is a comprehensive data model covering everything needed to address the complexities and challenges faced by cloud based insurance and financial services systems across all insurance markets. The model covers concepts including customer management, producer management, insurance product management, policy rating and quoting, policy issuance and administration, claims management, and much more. The Insurance and Financial Services data model is a 100% additive extension of the standard Salesforce data model and is designed to work with Salesforce Financial Services Cloud. Each ERD page in this section illustrates the important entities, relationships, and extensions to the Salesforce object model. For a list of the data, system, and integration objects for the Insurance and Financial Services data model, see the object list below. To understand the notation used in these diagrams, see About Entity Relationship Diagram Notation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

For more information, see the [Vlocity Insurance Data Model](https://vlocity-university.litmos.com/course/2484582) eLearning module.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Salesforce provides industry-specific data models, built on top of the Salesforce object model, for each of the industries served by Salesforce. The logical entity relationship diagrams (ERDs) provided in this section illustrate the important entities and relationships for a given topic. The ERDs illustrate how Salesforce extends the standard Salesforce object model to tailor it to the needs of each industry.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note _The content on this page may only be viewed by customers or partners of Vlocity who are authorized users of Vlocity cloud business applications pursuant to an agreement between Vlocity and such customer or partner, or in the absence of any such agreement, the terms at https://vlocity.com/terms (in either case, the "Main Agreement"). Employees and contractors of Vlocity may also view the content. The content is the highly confidential and proprietary information of Vlocity and is protected under the confidentiality obligations of the Main Agreement. Accordingly, the content may be used only as necessary to complete your responsibilities related to the Agreement. Copying and further distribution is prohibited without prior written consent from Vlocity._

Different ERDs apply depending on whether you use a harmonized org. (If harmonization is a new concept for you, see .)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d366384e64">
              <p style="margin-bottom:0;"> Vlocity Insurance Data Model</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d366384e69">
              <p style="margin-bottom:0;">Harmonized FSC Insurance Policy Object
                Model</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Vlocity Insurance Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d366384e64 ">
              <ul>
                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.v_data_models_vlocity_insurance_and_financial_services_data_model_667142.htm&amp;release=264.0.0&amp;type=5">Billing and Payments ERD</a>
                  </p>
                </li>
                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.v_data_models_vlocity_insurance_and_financial_services_data_model_667142.htm&amp;release=264.0.0&amp;type=5">Policy Management ERD</a>
                  </p>
                </li>
                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.v_data_models_vlocity_insurance_and_financial_services_data_model_667142.htm&amp;release=264.0.0&amp;type=5">Insurance Quoting and Applications ERD</a>
                  </p>
                </li>
                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.v_data_models_vlocity_insurance_and_financial_services_data_model_667142.htm&amp;release=264.0.0&amp;type=5">Insurance Claim Management ERD</a>
                  </p>
                </li>
                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.v_data_models_vlocity_insurance_and_financial_services_data_model_667142.htm&amp;release=264.0.0&amp;type=5">Insurance Customer Model ERD</a>
                  </p>
                </li>
                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.v_data_models_vlocity_insurance_and_financial_services_data_model_667142.htm&amp;release=264.0.0&amp;type=5">Vlocity Insurance and Financial Services Object List</a>
                  </p>
                </li>
              </ul>
            </td>
            <td data-label="Harmonized FSC Insurance Policy Object Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d366384e69 "><a name="v_data_models_vlocity_insurance_and_financial_services_data_model_667142__uuid-489feb60-2310-7b35-a232-821f0ccc8087_itemizedlist-idm3303267979288268"><!-- --></a>
              <ul id="v_data_models_vlocity_insurance_and_financial_services_data_model_667142__uuid-489feb60-2310-7b35-a232-821f0ccc8087_itemizedlist-idm3303267979288268">
                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.v_data_models_vlocity_insurance_and_financial_services_data_model_667142.htm&amp;release=264.0.0&amp;type=5">Billing and Payments ERD</a>
                  </p>
                </li>
                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.v_data_models_vlocity_insurance_and_financial_services_data_model_667142.htm&amp;release=264.0.0&amp;type=5">Policy Management with FSC Insurance ERD</a>
                  </p>
                </li>
                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.v_data_models_vlocity_insurance_and_financial_services_data_model_667142.htm&amp;release=264.0.0&amp;type=5">Insurance Quoting and Applications ERD</a>
                  </p>
                </li>
                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.v_data_models_vlocity_insurance_and_financial_services_data_model_667142.htm&amp;release=264.0.0&amp;type=5">Insurance Claim Management with FSC Insurance ERD</a>
                  </p>
                </li>
                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.v_data_models_vlocity_insurance_and_financial_services_data_model_667142.htm&amp;release=264.0.0&amp;type=5">Insurance Customer Model ERD</a>
                  </p>
                </li>
                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.v_data_models_vlocity_insurance_and_financial_services_data_model_667142.htm&amp;release=264.0.0&amp;type=5">Vlocity Insurance and Financial Services Object List</a>
                  </p>
                </li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

## Billing and Payments ERD

_Last updated as of September 2020_

![Entity Relationship Diagram for Billing and Payments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/insurance_billing_and_payments_erd.png)

## Policy Management ERD

_Last updated as of September 2020_

![Entity Relationship Diagram for Policy Management](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/insurance_policy_management_erd.png)

## Policy Management with FSC Insurance ERD

_Last updated as of March 2021_

![Entity Relationship Diagram for Policy Management with FSC Insurance](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/insurance___policy_mgmt_with_fsc_insurance.png)

## Insurance Quoting and Applications ERD

_Last updated as of September 2020_

![Entity Relationship Diagram for Insurance Quoting and Applications](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/insurance_quoting_and_applications_erd.png)

## Insurance Claim Management ERD

_Last updated as of September 2020_

![Entity Relationship Diagram for Claim Management](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/insurance_claim_management_erd.png)

## Insurance Claim Management with FSC Insurance ERD

_Last updated as of March 2021_

![Entity Relationship Diagram for Claim Management with FSC Insurance](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/insurance___claim_mgmt_with_fsc_insurance.png)

## Insurance Customer Model ERD

_Last updated as of September 2020_

![Entity Relationship Diagram for Customer Model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/insurance_customer_model_erd.png)

## Vlocity Insurance and Financial Services Object List

For details about Vlocity Insurance and Financial Services objects, see the [Insurance Object List](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/vlocityinsuranceandfinancialservicesobjectlist.pdf).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note This spreadsheet opens in a new tab and might take a few seconds to load.