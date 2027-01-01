---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ccaac807e8d1367fc61312e67aee05480d22990274ae69c637354e5f1ef1b1c
title: Customize the Information in the Service Details Page of the Customer Self-Service Portal (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_customize_the_information_in_the_service_details_page_of_the_customer_self_service_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_customize_the_information_in_the_service_details_page_of_the_customer_self_service_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd72d92178a264f28430bea2684922b19d301574e883d25b0ad9000f6f7b652f
description: "Details about each service are shown on a separate Service Details page (Asset Record page). This information is dynamically rendered based on the type of the service. It displays detailed information about the service:"
products:
  - Communications
release: "264"
---
# Customize the Information in the Service Details Page of the Customer Self-Service Portal (Managed Package)

Details about each service are shown on a separate Service Details page (Asset Record page). This information is dynamically rendered based on the type of the service. It displays detailed information about the service:

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

- The service name, by fetching the value of the Name field in the Asset object.
- The item name (a nickname for the service, which can be edited by users themselves by clicking the Edit icon.)
- By default, the service identifier (for example, the MSISDN) is shown. For services where this attribute isn't applicable, nothing is shown. This part can be extended to display any other information.
- A description of the service - by fetching the value of the Product Description field in the Product object associated with this asset.
- Options to launch quick actions to manage the service. For mobile services added by using Multiplay Subscription Management, the Manage menu allows you to launch all the applicable Multiplay Subscription Management workflows. For other services, you can configure the actions on the FlexCards as required. To customize the actions that appear in the Manage menu of each service, modify sfi\_SelfServiceAssetInformation.
- A card displaying more information about the service along with quick actions.
    
    - For a mobile prepaid service, a cash balance card appears. This card fetches information from the online charging system (for example, from the associated Matrixx instance) and shows the cash balance and the date of the last top-up. It also provides options to perform voucher top-up. To customize this card, modify sfi\_SelfServiceCashBalance.
    - For billable services such as postpaid mobile and internet services, a billing card appears. This card shows the outstanding bill, due date, and so on. To customize this card, modify sfi\_SelfServiceBillingInformation.
    - For term-based plans, the term information card appears with information about the period-used and the period-available. To customize this card, modify sfi\_SelfServiceBillingTermInfo. Term-based plans are identified by checking the Subtype\_\_c field in the Product object. By default, the term information card appears for postpaid plans. The attribute Contract Term is used to store the term value.
- A Usage section appears for mobile services. This section displays information about the balance and usage fetched from the online charging system (for example, from the associated Matrixx instance). This section is shown only for services for which usage information is available, such as any type of mobile services.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note
    
    For consumer internet, a usage card, which is a mock IP sfi\_GetBroadbandUsageDetailsFromMatrixxDemoResponse appears. You can replace this mock IP based on your requirements.
- A Top-Ups section appears for mobile services, showing information about top-ups associated with the service.
    
    To customize the information shown on the top-ups card, modify sfi\_SelfServiceTopupWrapper and sfi\_SelfServiceTopupCard.
- An Add-Ons section appears for mobile services, showing information about add-ons associated with the service. To customize the information shown on the add-ons card, modify sfi\_SelfServiceAddonContainer and sfi\_SelfServiceAddonCard.
- A Service Details section displaying more information about the service. This section uses the abstraction framework to fetch the required product attributes. For each attribute displayed in the Details section, a record must exist in the abstraction framework. For example, if you want to add the Data attribute to a 25 GB Prepaid Plan, then you can perform the following steps:
    
    1. In your Multiplay Subscription Management org, click the gear icon labeled Setup and then click Setup.
    2. In Quick Find, enter _Custom Metadata_, and click Custom Metadata Types.
    3. Go to VPL Abstraction Layer Setup and click Manage VPLAbstractionLayerSetups.
    4. Click New and enter the following details:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col>
                <col>
                <col>
                <col>
                <col>
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89058e169">
                    <p style="margin-bottom:0;">Integration Key</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89058e175">
                    <p style="margin-bottom:0;">Flow</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89058e181">
                    <p style="margin-bottom:0;">Target Group</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89058e187">
                    <p style="margin-bottom:0;">Target Type</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89058e193">
                    <p style="margin-bottom:0;">Target Entity</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Integration Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e169 ">
                    <p style="margin-bottom:0;">SelfServSdc_Attr_Plan_Data</p>
                  </td>

                  <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e175 ">
                    <p style="margin-bottom:0;">SelfServeServiceDetailsCard</p>
                  </td>

                  <td data-label="Target Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e181 ">
                    <p style="margin-bottom:0;">Mobile</p>
                  </td>

                  <td data-label="Target Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e187 ">
                    <p style="margin-bottom:0;">Attribute</p>
                  </td>

                  <td data-label="Target Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e193 ">
                    <p style="margin-bottom:0;">B2CCmex_ATTR_DATA_CHAR</p>
                  </td>

                </tr>
              </tbody>
            </table>
    5. Select the Active checkbox to display this attribute in the Details section.
    6. To modify an attribute, you can go to its record and click Edit. To remove an attribute from the Details section, you can simply deselect the Active checkbox, or you can delete its record.

A list of child assets in the Inclusions section. Each card in this section shows further details of the child assets if any. To customize the information shown on each card, modify sfi\_SelfServiceAssetInclusionwrapper and sfi\_SelfServiceInclusionCard. You can click the child asset to view further details. This section also uses the abstraction framework to fetch the required product attributes to display. The Manage menu lists applicable actions that you can launch specific to each child asset, and can be configured on the FlexCard sfi\_SelfServiceInclusionCard. The way you would add an attribute to a child asset in the Inclusions section, is similar to the way you would add an attribute displayed in the Service Details section described above. For example, if you want to add the Vanity type attribute or the Service Identifier field to the Phone Number inclusion, then you can create a new VPL Abstraction Layer Setup record for each of them with following details:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89058e270">

          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89058e273">
            <p style="margin-bottom:0;">For the&nbsp;Vanity Type&nbsp;attribute</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89058e279">
            <p style="margin-bottom:0;">For the&nbsp;Service Identifier&nbsp;field</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e270 ">
            <p style="margin-bottom:0;">Flow</p>
          </td>

          <td data-label="For the&nbsp;Vanity Type&nbsp;attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e273 ">
            <p style="margin-bottom:0;">SelfServeServiceDetailsCard</p>
          </td>

          <td data-label="For the&nbsp;Service Identifier&nbsp;field" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e279 ">
            <p style="margin-bottom:0;">SelfServeServiceDetailsCard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e270 ">
            <p style="margin-bottom:0;">Integration Key</p>
          </td>

          <td data-label="For the&nbsp;Vanity Type&nbsp;attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e273 ">
            <p style="margin-bottom:0;">SelfServSdc_Attr_PhoneNumber_VanityType</p>
          </td>

          <td data-label="For the&nbsp;Service Identifier&nbsp;field" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e279 ">
            <p style="margin-bottom:0;">SelfServSdc_Fld_PhoneNumb_ServIdentifier</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e270 ">
            <p style="margin-bottom:0;">Target Group</p>
          </td>

          <td data-label="For the&nbsp;Vanity Type&nbsp;attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e273 ">
            <p style="margin-bottom:0;">Mobile</p>
          </td>

          <td data-label="For the&nbsp;Service Identifier&nbsp;field" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e279 ">
            <p style="margin-bottom:0;">Mobile</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e270 ">
            <p style="margin-bottom:0;">Target Entity</p>
          </td>

          <td data-label="For the&nbsp;Vanity Type&nbsp;attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e273 ">
            <p style="margin-bottom:0;">B2CCmex_OFFERING_PHONE_NUMBER</p>
          </td>

          <td data-label="For the&nbsp;Service Identifier&nbsp;field" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e279 ">
            <p style="margin-bottom:0;">B2CCmex_OFFERING_PHONE_NUMBER</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e270 ">
            <p style="margin-bottom:0;">Target Entity Context</p>
          </td>

          <td data-label="For the&nbsp;Vanity Type&nbsp;attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e273 ">
            <p style="margin-bottom:0;">RootChild</p>
          </td>

          <td data-label="For the&nbsp;Service Identifier&nbsp;field" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e279 ">
            <p style="margin-bottom:0;">RootChild</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e270 ">
            <p style="margin-bottom:0;">Target Type</p>
          </td>

          <td data-label="For the&nbsp;Vanity Type&nbsp;attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e273 ">
            <p style="margin-bottom:0;">Attribute</p>
          </td>

          <td data-label="For the&nbsp;Service Identifier&nbsp;field" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e279 ">
            <p style="margin-bottom:0;">Field</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e270 ">
            <p style="margin-bottom:0;">Target</p>
          </td>

          <td data-label="For the&nbsp;Vanity Type&nbsp;attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e273 ">
            <p style="margin-bottom:0;">B2CCmex_ATTR_VANITY_TYPE_CHAR</p>
          </td>

          <td data-label="For the&nbsp;Service Identifier&nbsp;field" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e279 ">
            <p style="margin-bottom:0;">vlocity_cmt__ServiceIdentifier__c</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e270 ">
            <p style="margin-bottom:0;">Parent Entity Context</p>
          </td>

          <td data-label="For the&nbsp;Vanity Type&nbsp;attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e273 ">
            <p style="margin-bottom:0;">Root</p>
          </td>

          <td data-label="For the&nbsp;Service Identifier&nbsp;field" class="slds-cell-wrap" style="vertical-align:top;" headers="d89058e279 ">
            <p style="margin-bottom:0;">Root</p>
          </td>

        </tr>
      </tbody>
    </table>