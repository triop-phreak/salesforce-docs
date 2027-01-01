---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c507fb210ddee3c676d97a3afb194e3b8649dd57fc829c07149f82cf4292c2c4
title: Insurance and Financial Services Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_vlocity_insurance_and_financial_services_data_model_651683.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_and_financial_services_data_model_651683.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17778ed0e23149ec466558f964ec55940ab24d3d29352b50da0b44fb9cfcd301
description: The Insurance and Financial Services data model is a comprehensive data model designed to address the complexities and challenges faced by cloud-based insurance and financial services systems across insurance markets.
products:
  - Insurance
release: "264"
---
# Insurance and Financial Services Data Model

The Insurance and Financial Services data model is a comprehensive data model designed to address the complexities and challenges faced by cloud-based insurance and financial services systems across insurance markets.

The model covers concepts including customer management, producer management, insurance product management, policy rating and quoting, policy issuance and administration, claims management, and much more. The Insurance and Financial Services data model is a 100% additive extension of the standard Salesforce data model and is designed to work with Salesforce Financial Services Cloud. Each ERD page in this section illustrates the important entities, relationships, and extensions to the Salesforce object model. For a list of the data, system, and integration objects for the Insurance and Financial Services data model, see the object list below. To understand the notation used in these diagrams, see the [About Entity Relationship Diagram Notation](https://help.salesforce.com/s/articleview?id=ind.v_data_models_about_vlocity_entity_relationship_diagram_notation_666736.htm&type=5).

Different ERDs apply depending on whether you use a harmonized org. (If harmonization is a new concept for you, see [Plan Your Switch to the Salesforce Data Model](https://help.salesforce.com/s/articleView?id=ind.insurance_harmonize_your_vlocity_insurance_org_598191.htm&release=264.0.0&type=5 "Switching to the Salesforce data model ensures you get new and enhanced features for the Digital Insurance Platform in the future. But it's up to you whether to harmonize, and when. It's a large undertaking that requires an analysis of your org, and potentially updates to custom components.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d240311e56">
              <p style="margin-bottom:0;"> Vlocity Insurance Data Model</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d240311e62">
              <p style="margin-bottom:0;">Harmonized FSC Insurance Policy Object Model</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Vlocity Insurance Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d240311e56 ">
              <ul>
                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_and_financial_services_data_model_651683.htm&amp;release=264.0.0&amp;type=5">Billing and Payments ERD</a>
                  </p>
                </li>

                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_and_financial_services_data_model_651683.htm&amp;release=264.0.0&amp;type=5">Policy Management ERD</a>
                  </p>
                </li>

                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_and_financial_services_data_model_651683.htm&amp;release=264.0.0&amp;type=5">Insurance Quoting and Applications ERD</a>
                  </p>
                </li>

                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_and_financial_services_data_model_651683.htm&amp;release=264.0.0&amp;type=5">Insurance Claim Management ERD</a>
                  </p>
                </li>

                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_and_financial_services_data_model_651683.htm&amp;release=264.0.0&amp;type=5">Insurance Customer Model ERD</a>
                  </p>
                </li>

                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_and_financial_services_data_model_651683.htm&amp;release=264.0.0&amp;type=5">Vlocity Insurance and Financial Services Object List</a>
                  </p>
                </li>

              </ul>
            </td>

            <td data-label="Harmonized FSC Insurance Policy Object Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d240311e62 "><a name="insurance_vlocity_insurance_and_financial_services_data_model_651683__uuid-1e42e511-b834-bcdd-03e4-0ccaff692444_itemizedlist-idm3303267979288268"><!-- --></a>
              <ul id="insurance_vlocity_insurance_and_financial_services_data_model_651683__uuid-1e42e511-b834-bcdd-03e4-0ccaff692444_itemizedlist-idm3303267979288268">
                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_and_financial_services_data_model_651683.htm&amp;release=264.0.0&amp;type=5">Billing and Payments ERD</a>
                  </p>
                </li>

                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_and_financial_services_data_model_651683.htm&amp;release=264.0.0&amp;type=5">Policy Management with FSC Insurance ERD</a>
                  </p>
                </li>

                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_and_financial_services_data_model_651683.htm&amp;release=264.0.0&amp;type=5">Insurance Quoting and Applications ERD</a>
                  </p>
                </li>

                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_and_financial_services_data_model_651683.htm&amp;release=264.0.0&amp;type=5">Insurance Claim Management with FSC Insurance ERD</a>
                  </p>
                </li>

                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_and_financial_services_data_model_651683.htm&amp;release=264.0.0&amp;type=5">Insurance Customer Model ERD</a>
                  </p>
                </li>

                <li>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_and_financial_services_data_model_651683.htm&amp;release=264.0.0&amp;type=5">Vlocity Insurance and Financial Services Object List</a>
                  </p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Billing and Payments ERD

_Last updated as of September 2020_

![Entity Relationship Diagram for Billing and Payments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/insurance_billing_and_payments_erd.png)

## Policy Management ERD

_Last updated as of September 2020_

![Entity Relationship Diagram for Policy Management](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/insurance_policy_management_erd.png)

## Policy Management with FSC Insurance ERD

_Last updated as of March 2021_

![Entity Relationship Diagram for Policy Management with FSC Insurance](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/insurance___policy_mgmt_with_fsc_insurance.png)

## Insurance Quoting and Applications ERD

_Last updated as of September 2020_

![Entity Relationship Diagram for Insurance Quoting and Applications](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/insurance_quoting_and_applications_erd.png)

## Insurance Claim Management ERD

_Last updated as of September 2020_

![Entity Relationship Diagram for Claim Management](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/insurance_claim_management_erd.png)

## Insurance Claim Management with FSC Insurance ERD

_Last updated as of March 2021_

![Entity Relationship Diagram for Claim Management with FSC Insurance](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/insurance___claim_mgmt_with_fsc_insurance.png)

## Insurance Customer Model ERD

_Last updated as of September 2020_

![Entity Relationship Diagram for Customer Model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/insurance_customer_model_erd.png)

## Vlocity Insurance and Financial Services Object List

For details about Vlocity Insurance and Financial Services objects, see the [Insurance Object List](https://volt.my.salesforce.com/sfc/p/#o0000000ikm8/a/3m000000nxup/nfawj2wseajgmzm8.jzxvxhqyii4wlslrt9e1c5wcfk).