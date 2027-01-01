---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c243748c8e4ab4c69dc396e2cd90a45735b8240fc72eb6f21bf8000ae4f28a7
title: VPL Metadata Config (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_vpl_metadata_config_71224.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_vpl_metadata_config_71224.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f15fffc4e22f378322dd1055baa7443b8c31a85e65984ea3998830ca563375de
description: This custom metadata type is used to manage various org settings specific to Multiplay Subscription Management. Here's how these records are used in Multiplay Subscription Management.
products:
  - Communications
release: "264"
---
# VPL Metadata Config (Managed Package)

This custom metadata type is used to manage various org settings specific to Multiplay Subscription Management. Here's how these records are used in Multiplay Subscription Management.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78503e48">
            <p style="margin-bottom:0;">Record Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78503e54">
            <p style="margin-bottom:0;">Fields</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78503e60">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">Agent_baseURL</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p><strong class="uicontrol">Label</strong>: Agent baseURL</p>
            <p style="margin-bottom:0;"><strong class="uicontrol">VPL Config Value</strong>: The base lightning URL of the org. For example: <code>https://&lt;domain_name&gt;.lightning.force.com</code></p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">The base URL used for the agent console. This base URL is used in the agent workflows to construct the redirect URL.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">BulkPreprovisionData_DataValidationVIP</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p>Label: BulkPreprovisionData_DataValidationVIP</p>
            <p style="margin-bottom:0;">VPL Config Value: SFI-PreProvisionedDataValidation</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">The name of the Integration Procedure that is used to validate data in the Bulk Upload workflow. This Integration Procedure is called by the vlocity_cmt. B2CCmexCallIntegrationProcedure Apex class.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">BulkPreprovisionData_PostProcessVIP</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p>Label: BulkPreprovisionData_PostProcessVIP</p>
            <p style="margin-bottom:0;">VPL Config Value: SFI-BulkPreProvisioningPostProcess</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">The name of the Integration Procedure that is used to do the postprocessing tasks in the Bulk Upload workflow. This Integration Procedure creates an account, contact, account-contact relationship (ACR), and order, and initiates order processing. This Integration Procedure is called by the vlocity_cmt. B2CCmexCallIntegrationProcedure Apex class.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">BulkPreprovisionData_PreProcessVIP</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p>Label: BulkPreprovisionData_PreProcessVIP</p>
            <p style="margin-bottom:0;">VPL Config Value: SFI-BulkPreProcess</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">The name of the Integration Procedure that is used to do the preprocessing tasks in the Bulk Upload workflow. This Integration Procedure is called by the vlocity_cmt. B2CCmexCallIntegrationProcedure Apex class.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">Community_baseUrl</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p><strong class="uicontrol">Label</strong>: Community baseURL</p>
            <p style="margin-bottom:0;"><strong class="uicontrol">VPL Config Value</strong>: The base community URL of the org, without the path appended. For example: <code>https://&lt;site_name&gt;.force.com</code></p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">The base URL used for the customer portal, but without <code>/s</code> at the end. This base URL is used to construct the URLs used for navigation within the community. For example, this base URL is used when you construct a URL to go to a page that launches an OmniScript.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">ConsumerAccountRecordTypeId</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p>Label: ConsumerAccountRecordTypeId</p>
            <p style="margin-bottom:0;">VPL Config Value: The record ID of the Consumer record type of the Account object. For example: 0125e00000097EFAAY</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">The record ID used when creating the consumer account record in the Bulk Upload workflow. This record ID associates the consumer account type with the subscriber created by the Bulk Upload workflow.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">Customer_baseURL</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p><strong class="uicontrol">Label</strong>: Customer baseURL</p>
            <p style="margin-bottom:0;"><strong class="uicontrol">VPL Config Value</strong>: The base community URL of the org. For example: <code>https://&lt;site_name&gt;.force.com/s</code></p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">The base URL used for the customer portal, with <code>/s</code> appended. This base URL is used in the welcome email and in the forgot password workflow to construct the URL for subscribers to set or reset their password. It is also used in the customer workflows to construct the redirect URL.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">CustomerAccountOwnerProfileName</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p>Label: CustomerAccountOwnerProfileName</p>
            <p style="margin-bottom:0;">VPL Config Value: System Administrator</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">The profile name of the owner of the account record created for each customer in Multiplay Subscription Management. This is used in the Explore and Join workflow. Ownership of customer accounts is assigned to any user with the profile specified here and a not-null role. By default, the System Administrator profile is used to identify potential customer account owners.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">CustomerCommunityUser</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p><strong class="uicontrol">Label</strong>: The record ID of the profile assigned to subscribers.</p>
            <p style="margin-bottom:0;"><strong class="uicontrol">VPL Config Value</strong>: Customer</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">The profile ID entered here is used to identify the user as a subscriber. This information is used in the customer portal, to allow subscribers to access the relevant pages. By default, the Mobile Subscription Self Service Customer&nbsp;profile is assigned to subscribers and its record ID is entered here.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">CustomerProfileName</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p>Label: CustomerProfileName</p>
            <p style="margin-bottom:0;">VPL Config Value: Mobile Subscription Self Service Customer</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">The name of the profile that should be used for customers added during the Explore and Join workflow. This profile name is used in an Apex class.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">DefaultshippingOption</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p><strong class="uicontrol">Label</strong>: DefultshippingOption</p>
            <p style="margin-bottom:0;"><strong class="uicontrol">VPL Config Value</strong>: B2CCmex_STANDARD_SHIPPING_FEE</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">The product code associated with the default shipping product. This product code is used in workflows that require products to be shipped to the subscriber. Change this value if you change the product code associated with the default shipping product.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">Demo_Flag</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p>Label: Demo Flag</p>
            <p style="margin-bottom:0;">VPL Config Value: false</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">The demo flag allows you to disable calls to the Matrixx instance in the Top-Up Cash Balance workflow and the Top-Up Via Voucher workflow. When you set the demo flag to true, static, demo data is returned for balances in these workflows. If you have a Matrixx instance set up, or if you want to use the demo Matrixx instance provided by default, you can set this value to false. By default, the demo flat is disabled and the top-up workflows fetch and update balances on the demo Matrixx instance.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">FreeChangeNumberCount</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p>Label: FreeChangeNumberCount</p>
            <p style="margin-bottom:0;">VPL Config Value: 1</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">The number of times no fee is added when a number change is requested.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">GoogleMapAPI</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p>Label: GoogleMapAPI</p>
            <p style="margin-bottom:0;">VPL Config Value: none</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">The API key for the Google Maps Geolocation API. This API key is required to display the Google Maps component in the agent console. When an API key is entered, a map displays the billing address location. By default, no API key is entered and a map isn't displayed in the agent console.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">OrderSubmitMode</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p>Label: OrderSubmitMode</p>
            <p style="margin-bottom:0;">VPL Config Value: CPQ</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">The order submission mode that is used by the SFI-SubmitOrder Integration Procedure. By default, Industries CPQ is used to submit orders. Alternatively, you can specify XOM to use Order Management to submit orders.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">PriceListId</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p><strong class="uicontrol">Label</strong>: PriceListId</p>
            <p style="margin-bottom:0;"><strong class="uicontrol">VPL Config Value</strong>: The record ID of the price list.</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">The price list identified here is used by the bulk upload utility to fetch prices while creating orders.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">RecordType</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p><strong class="uicontrol">Label</strong>: The record type ID of an account created when adding a subscriber.</p>
            <p style="margin-bottom:0;"><strong class="uicontrol">VPL Config Value</strong>: RecordTypeId</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">The account record type assigned to subscribers is always <strong class="uicontrol">consumer</strong>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">Service_Agent</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p><strong class="uicontrol">Label</strong>: The record ID of the service agent profile.</p>
            <p style="margin-bottom:0;"><strong class="uicontrol">VPL Config Value</strong>: Agent</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">Users with this profile are identified as agents. This value determines the operations the user can perform in a workflow.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Record Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e48 ">
            <p style="margin-bottom:0;">System_Administrator</p>
          </td>

          <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e54 ">
            <p><strong class="uicontrol">Label</strong>: The record ID of the system administrator profile.</p>
            <p style="margin-bottom:0;"><strong class="uicontrol">VPL Config Value</strong>: Agent</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78503e60 ">
            <p style="margin-bottom:0;">Users with this profile are also identified as agents. This value determines the operations the user can perform in a workflow.</p>
          </td>

        </tr>
      </tbody>
    </table>