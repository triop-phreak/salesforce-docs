---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7a706e779ca04eca7901794ccb388fa2e0aae8df8f54366df1eb1c0eef7697d
title: Customize the Information Shown in the Services Page and the Service Detail Page (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_customize_the_information_shown_in_the_services_page_and_the_servicedetail_page_69500.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_information_shown_in_the_services_page_and_the_servicedetail_page_69500.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f6dfa96035b1d2fb94d5e4f2082c8682aba786735de8b1f41adbd1325bc662c
description: The Services section shows a list of all the services associated with the account, along with detailed information about each service. For product bundles, details about the child products are also shown.
products:
  - Communications
release: "264"
---
# Customize the Information Shown in the Services Page and the Service Detail Page (Managed Package)

The Services section shows a list of all the services associated with the account, along with detailed information about each service. For product bundles, details about the child products are also shown.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

The Services section also includes a **Search** option, which searches the nick name field by default. You can use the **Advanced Search** option to search other fields such as **Item Name**, **Asset Name**, or **Service Identifier**. You can add rows to **Advanced Search** to search by other fields. You can also customize the default search options.

By default, the Services section lists five services, and the **Load more** option allows you to show more services. Each service is shown on a separate Asset Record page, which displays:

- The service name.
- A descriptive name for the asset, which can be edited by agents or by subscribers themselves by using the customer self service portal.
- Any other attributes configured for display. By default, the service identifier (for example, the MSISDN) is shown. For services where this attribute isn't applicable, nothing is shown.
- Options to launch quick actions to manage the service. For services added by using Multiplay Subscription Management, the **Manage** menu allows you to launch all the applicable Multiplay Subscription Management workflows. For services added by using CPQ functionality, the **Manage** menu allows you to launch standard CPQ operations.
- A card displaying more information about the service along with quick actions. For example, for a prepaid service, this card fetches information from the online charging system (for example, from the associated Matrixx instance) and shows the cash balance and the date of the last top up. It also provides options to perform a cash or voucher top up. For term-based plans, another card is shown with information about the period used and the period available.
- A Usage Details section displaying information fetched from the online charging system. This section is shown only for services for which usage information is available.
- A Details section displaying more information about the service. This section uses the abstraction framework to fetch the required product attributes. For each attribute displayed in the Details section, a record must exist in the abstraction framework. For example, if you want to add the Data attribute to a 25 GB Prepaid Plan, then you can perform the following steps:
    
    1. In your Multiplay Subscription Management org, click the gear icon labeled Setup and then click Setup.
    2. In Quick Find, enter _Custom Metadata_ and click Custom Metadata Types.
    3. Go to VPL Abstraction Layer Setup and click Manage VPLAbstractionLayerSetups.
    4. Click New and enter the following details:
        
        - Integration Key: Sdc\_Attr\_Plan\_Data
        - Flow: ServiceDetailsCard
        - Target Group: Mobile
        - Target Type: Attribute
        - Target Entity: B2CCmex\_ATTR\_DATA\_CHAR
    5. Select the Active checkbox to display this attribute in the Details section.
    6. To modify an attribute, you can go to its record and click Edit. To remove an attribute from the Details section, you can simply deselect the Active checkbox, or you can delete its record.

A list of child assets in the Inclusions section. Each card in this section shows further details of the child assets. This section also uses the abstraction framework to fetch the required product attributes to display. The **Manage** menu lists applicable actions that you can launch specific to each child asset. The way you would add an attribute to a child asset in the Inclusions section, is similar to the way you would add an attribute displayed in the Details section described above. For example, if you want to add the Vanity type attribute or the Service Identifier field to the Phone Number inclusion, then you can create a new VPL Abstraction Layer Setup record for each of them with following details:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81852e210">&nbsp;</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81852e212">
            <p style="margin-bottom:0;">For the Vanity Type attribute</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81852e218">
            <p style="margin-bottom:0;">For the Service Identifier field</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e210 ">
            <p style="margin-bottom:0;">Flow</p>
          </td>

          <td data-label="For the Vanity Type attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e212 ">
            <p style="margin-bottom:0;">ServiceDetailsCard</p>
          </td>

          <td data-label="For the Service Identifier field" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e218 ">
            <p style="margin-bottom:0;">ServiceDetailsCard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e210 ">
            <p style="margin-bottom:0;">Integration Key</p>
          </td>

          <td data-label="For the Vanity Type attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e212 ">
            <p style="margin-bottom:0;">Sdc_Attr_PhoneNumber_VanityType</p>
          </td>

          <td data-label="For the Service Identifier field" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e218 ">
            <p style="margin-bottom:0;">Sdc_Fld_PhoneNumb_ServiceIdentifier</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e210 ">
            <p style="margin-bottom:0;">Target Group</p>
          </td>

          <td data-label="For the Vanity Type attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e212 ">
            <p style="margin-bottom:0;">Mobile</p>
          </td>

          <td data-label="For the Service Identifier field" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e218 ">
            <p style="margin-bottom:0;">Mobile</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e210 ">
            <p style="margin-bottom:0;">Target Entity</p>
          </td>

          <td data-label="For the Vanity Type attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e212 ">
            <p style="margin-bottom:0;">B2CCmex_OFFERING_PHONE_NUMBER</p>
          </td>

          <td data-label="For the Service Identifier field" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e218 ">
            <p style="margin-bottom:0;">B2CCmex_OFFERING_PHONE_NUMBER</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e210 ">
            <p style="margin-bottom:0;">Target Entity Context</p>
          </td>

          <td data-label="For the Vanity Type attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e212 ">
            <p style="margin-bottom:0;">RootChild</p>
          </td>

          <td data-label="For the Service Identifier field" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e218 ">
            <p style="margin-bottom:0;">RootChild</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e210 ">
            <p style="margin-bottom:0;">Target Type</p>
          </td>

          <td data-label="For the Vanity Type attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e212 ">
            <p style="margin-bottom:0;">Attribute</p>
          </td>

          <td data-label="For the Service Identifier field" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e218 ">
            <p style="margin-bottom:0;">Field</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e210 ">
            <p style="margin-bottom:0;">Target</p>
          </td>

          <td data-label="For the Vanity Type attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e212 ">
            <p style="margin-bottom:0;">B2CCmex_ATTR_VANITY_TYPE_CHAR</p>
          </td>

          <td data-label="For the Service Identifier field" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e218 ">
            <p style="margin-bottom:0;">vlocity_cmt__ServiceIdentifier__c</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e210 ">
            <p style="margin-bottom:0;">Parent Entity Context</p>
          </td>

          <td data-label="For the Vanity Type attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e212 ">
            <p style="margin-bottom:0;">Root&nbsp;</p>
          </td>

          <td data-label="For the Service Identifier field" class="slds-cell-wrap" style="vertical-align:top;" headers="d81852e218 ">
            <p style="margin-bottom:0;">Root</p>
          </td>

        </tr>
      </tbody>
    </table>

An Add-Ons section and a Top-Ups section, if applicable, showing information about add ons and top ups associated with the service.

In this section, you can customize the information that's shown on various cards and the actions listed in the **Manage** menu for each card.