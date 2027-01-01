---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6943d464eb651ad72ccf5c5f45941f0479bb324bbf45656f6ad7171eb0aae7a8
title: Broker Digital Experience Site Component Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_broker_digital_experience_site_component_catalog_644436.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_broker_digital_experience_site_component_catalog_644436.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4f9a6438664e666ddeccca4e958a4f11285564ff86d2c5853be92cde8cbe5d4
description: The Broker site contains a bunch of components to get you started with providing your brokers with functionality they can use to create quotes, issue policies, and manage policies.
products:
  - Insurance
release: "264"
---
# Broker Digital Experience Site Component Catalog

The Broker site contains a bunch of components to get you started with providing your brokers with functionality they can use to create quotes, issue policies, and manage policies.

These components fall into three categories:

- FlexCard Based Components
    
    Created for use in the Broker site, these components use FlexCards that you can customize and activate to compile LWCs for use in the site
- LWCs
    
    Used in multiple UIs, you can extend these components to make changes specific to the Broker site
- Classic Card Based Components
    
    Used in multiple UIs, you can customize these components in the Classic Card designer and activate them to generate LWS for use in the site

Some of these components call data sources:

- Omnistudio Data Mappers
- Integration Procedures
- [Insurance Services Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_and_health_insurance_services_catalog.htm&release=264.0.0&type=5 "Get quote, policy, and claims systems up and running by using an extensive catalog of Digital Insurance Platform services. The services are methods of Apex classes that carry out common actions for insurance companies and health plans. They help you build end-to-end business processes faster by reducing or eliminating the need for custom programming.")
    
    To learn more about specific services used by experience components, go to the topic linked here, find the service, and click its link.

All of these data sources come out-of-the-box with Vlocity Insurance. The Data Mappers and Integration Procedures are listed in tables below.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="FlexCard Based Components">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d382725e109">
            <p style="margin-bottom:0;">Component</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d382725e115">
            <p style="margin-bottom:0;">LWC Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d382725e121">
            <p style="margin-bottom:0;">What It Does</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e109 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_account_record_header_component_645076.htm&amp;release=264.0.0&amp;type=5" title="This component shows brokers a snapshot of data about the account they're looking at. This info can help them contact the account holder and chat about the weather in their location as an icebreaker.">Insurance Account Record Header Component</a>
            </p>
          </td>

          <td data-label="LWC Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e115 ">
            <p style="margin-bottom:0;">cfInsAccountHeader</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e121 ">
            <p style="margin-bottom:0;">Displays information about the specified account in its header.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e109 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_account_quote_list_component_644983.htm&amp;release=264.0.0&amp;type=5" title="On this component, brokers see a list of all the quotes attached to a specific account.">Insurance Account Quote List Component</a>
            </p>
          </td>

          <td data-label="LWC Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e115 ">
            <p style="margin-bottom:0;">cfInsAccountQuoteList</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e121 ">
            <p style="margin-bottom:0;">Displays a list of quotes attached to the specified account.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e109 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_account_insurance_policy_list_component_644687.htm&amp;release=264.0.0&amp;type=5" title="On this component, brokers can see a list plus key details about each policy attached to a specific account.">Insurance Account Insurance Policy List Component</a>
            </p>
          </td>

          <td data-label="LWC Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e115 ">
            <p style="margin-bottom:0;">cfInsAccountInsurancePolicyList</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e121 ">
            <p style="margin-bottom:0;">Displays a list of insurance policies attached to the specified account (FSC).</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e109 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_accountassetpolicy_list_component_644807.htm&amp;release=264.0.0&amp;type=5" title="On this component, brokers can see a list plus key details about each policy attached to a specific account.">Insurance Account (Asset) Policy List Component</a>
            </p>
          </td>

          <td data-label="LWC Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e115 ">
            <p style="margin-bottom:0;">cfInsAccountPolicyList</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e121 ">
            <p style="margin-bottom:0;">Displays a list of policies attached to the specified account (asset-based policy records).</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e109 ">
            <p style="margin-bottom:0;">

              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_quote_list_component_for_the_homepage_645171.htm&amp;release=264.0.0&amp;type=5" title="Your brokers need to see the quotes they're working on in list form. This component displays that list.">Insurance Quote List Component for the Homepage</a>

            </p>
          </td>

          <td data-label="LWC Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e115 ">
            <p style="margin-bottom:0;">cfInsQuoteListCard</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e121 ">
            <p style="margin-bottom:0;">Displays a list of quotes on the homepage of the site.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e109 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_insurance_policy_record_header_component_645561.htm&amp;release=264.0.0&amp;type=5" title="This component shows brokers a snapshot of data about the insurance policy they're looking at.">Insurance Insurance Policy Record Header Component</a>
            </p>
          </td>

          <td data-label="LWC Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e115 ">
            <p style="margin-bottom:0;">cfInsInsurancePolicyHeader</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e121 ">
            <p style="margin-bottom:0;">Displays information about the specified insurance policy (FSC).</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e109 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_account_asset_record_header_component_645367.htm&amp;release=264.0.0&amp;type=5" title="This component shows brokers a snapshot of data about the asset-based policy they're looking at.">Insurance Account Asset Record Header Component</a>
            </p>
          </td>

          <td data-label="LWC Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e115 ">
            <p style="margin-bottom:0;">cfInsAccountAssetHeader</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e121 ">
            <p style="margin-bottom:0;">Displays information about the specified insurance policy (asset-based policy records).</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e109 ">
            <p style="margin-bottom:0;">

              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_quote_record_header_645467.htm&amp;release=264.0.0&amp;type=5" title="This component shows brokers a snapshot of data about the quote they're looking at. This info can help them get a quick idea of the status of the quote, including the quote status and the date the quote expires.">Insurance Quote Record Header</a>

            </p>
          </td>

          <td data-label="LWC Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e115 ">
            <p style="margin-bottom:0;">cfInsQuoteHeader</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e121 ">
            <p style="margin-bottom:0;">Display information about the specified quote.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e109 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_account_policy_list_flyout_644916.htm&amp;release=264.0.0&amp;type=5" title="Users can click a link on the Insurance Account Insurance Policy List Component or the Insurance Account (Asset) Policy List Component component to see the contents of this component, which shows additional information about the price of the policy.">Insurance Account Policy List Flyout</a>
            </p>
          </td>

          <td data-label="LWC Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e115 ">
            <p style="margin-bottom:0;">cfInsAccountPolicyListFlyout</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e121 ">
            <p>Displays additional information about a policy in a flyout</p>
            <p style="margin-bottom:0;">Called by Account Insurance Policy List and Account Policy List.</p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="LWCs">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d382725e403">
            <p style="margin-bottom:0;">Component</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d382725e409">
            <p style="margin-bottom:0;">LWC Name</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e403 ">
            <p style="margin-bottom:0;"> Vlocity State Transition</p>
          </td>

          <td data-label="LWC Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e409 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">stateTransition</strong>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e403 ">
            <p style="margin-bottom:0;"> Vlocity Rules Log</p>
          </td>

          <td data-label="LWC Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e409 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">rulesLog</strong>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e403 ">
            <p style="margin-bottom:0;"> Vlocity Insurance Policy</p>
          </td>

          <td data-label="LWC Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e409 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">insPolicy</strong>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e403 ">
            <p style="margin-bottom:0;"> Vlocity Insurance Policy Insured Items</p>
          </td>

          <td data-label="LWC Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e409 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">insPolicyInsuredItems</strong>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e403 ">
            <p style="margin-bottom:0;"> Vlocity Insurance Quote</p>
          </td>

          <td data-label="LWC Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e409 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">insQuote</strong>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e403 ">
            <p style="margin-bottom:0;"> Vlocity Insurance Quote Insured Items</p>
          </td>

          <td data-label="LWC Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e409 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">insQuoteInsuredItems</strong>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e403 ">
            <p style="margin-bottom:0;">Insurance Trailing Documents Components</p>
          </td>

          <td data-label="LWC Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e409 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">insTrailingDocuments</strong>
            </p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Classic Card Based Components">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d382725e563">
            <p style="margin-bottom:0;">Component</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d382725e569">
            <p style="margin-bottom:0;">LWC Names</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d382725e575">
            <p style="margin-bottom:0;">What It Does</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e563 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">ins-quote-actions</strong>
            </p>
          </td>

          <td data-label="LWC Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e569 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">cfInsQuoteActions</strong>
            </p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e575 ">
            <p style="margin-bottom:0;">Displays actions a user can take from the Quote page, and contains a pubsub action that lets the user issue an insurance policy.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e563 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">ins-insurance-policy-actions</strong>
            </p>
          </td>

          <td data-label="LWC Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e569 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">cfInsInsurancePolicyActions</strong>
            </p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e575 ">
            <p style="margin-bottom:0;">Displays actions a user can take from the Policy page. This component comes with pre-built ations to modify policies and create endorsement quotes.</p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Data Mappers Used as Data Sources">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d382725e655">
            <p style="margin-bottom:0;">Data Mapper</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d382725e661">
            <p style="margin-bottom:0;">Components that Use It</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e655 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">InsGetQuoteByProducer</strong>
            </p>
          </td>

          <td data-label="Components that Use It" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e661 ">
            <p style="margin-bottom:0;">Quote List (on the Homepage)</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e655 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">InsGetAccountInsurancePolicyList</strong>
            </p>
          </td>

          <td data-label="Components that Use It" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e661 ">
            <p style="margin-bottom:0;">Account Insurance Policy List</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e655 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">InsGetAccountPolicyList</strong>
            </p>
          </td>

          <td data-label="Components that Use It" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e661 ">
            <p style="margin-bottom:0;">Account Policy List (Asset)</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Mapper" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e655 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">InsGetAccountQuoteList</strong>
            </p>
          </td>

          <td data-label="Components that Use It" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e661 ">
            <p style="margin-bottom:0;">Account Quote List</p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Integration Procedures Used as Data Sources">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d382725e759">
            <p style="margin-bottom:0;">Integration Procedure</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d382725e765">
            <p style="margin-bottom:0;">Components that Use It</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e759 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">InsRecordHeader_getDetails</strong>
            </p>
          </td>

          <td data-label="Components that Use It" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e765 ">
            <p style="margin-bottom:0;">Account Record Header</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e759 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">InsRecordHeaderQuote_getDetails</strong>
            </p>
          </td>

          <td data-label="Components that Use It" class="slds-cell-wrap" style="vertical-align:top;" headers="d382725e765 ">
            <p style="margin-bottom:0;">Quote Record header</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Insurance Account Insurance Policy List Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_account_insurance_policy_list_component_644687.htm&release=264.0.0&type=5)**  
    On this component, brokers can see a list plus key details about each policy attached to a specific account.
- **[Insurance Account (Asset) Policy List Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_accountassetpolicy_list_component_644807.htm&release=264.0.0&type=5)**  
    On this component, brokers can see a list plus key details about each policy attached to a specific account.
- **[Insurance Account Quote List Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_account_quote_list_component_644983.htm&release=264.0.0&type=5)**  
    On this component, brokers see a list of all the quotes attached to a specific account.
- **[Insurance Account Record Header Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_account_record_header_component_645076.htm&release=264.0.0&type=5)**  
    This component shows brokers a snapshot of data about the account they're looking at. This info can help them contact the account holder and chat about the weather in their location as an icebreaker.
- **[Insurance Quote List Component for the Homepage](https://help.salesforce.com/s/articleView?id=ind.insurance_quote_list_component_for_the_homepage_645171.htm&release=264.0.0&type=5)**  
    Your brokers need to see the quotes they're working on in list form. This component displays that list.
- **[insRecordListTable LWC](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insrecordlisttable_lwc_645253.htm&release=264.0.0&type=5)**  
    This component displays a list of records from a data source that is provided to the component.
- **[insRecordHeader LWC](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insrecordheader_lwc_645312.htm&release=264.0.0&type=5)**  
    This component displays record data as a header.
- **[Insurance Account Asset Record Header Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_account_asset_record_header_component_645367.htm&release=264.0.0&type=5)**  
    This component shows brokers a snapshot of data about the asset-based policy they're looking at.
- **[Insurance Quote Record Header](https://help.salesforce.com/s/articleView?id=ind.insurance_quote_record_header_645467.htm&release=264.0.0&type=5)**  
    This component shows brokers a snapshot of data about the quote they're looking at. This info can help them get a quick idea of the status of the quote, including the quote status and the date the quote expires.
- **[Insurance Insurance Policy Record Header Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_insurance_policy_record_header_component_645561.htm&release=264.0.0&type=5)**  
    This component shows brokers a snapshot of data about the insurance policy they're looking at.