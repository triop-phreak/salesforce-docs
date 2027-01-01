---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 154ee0a01d7224d3699dfb364e59932a7f153dccaa5fa3787b62b2b1c6493704
title: Configure Action Buttons for Submitting and Inquiring about Authorization Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_utlization_management_provider_action_buttons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_provider_action_buttons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c569641ae75cd5f94c58dc07c504484fb47256cfe00f54513ba754c8464a65d
description: Help your provider users to launch Omniscripts and handle authorization request submissions and inquiries in an efficient manner by adding Flexcard-based action buttons to pages.
products:
  - Health
release: "264"
---
# Configure Action Buttons for Submitting and Inquiring about Authorization Requests

Help your provider users to launch Omniscripts and handle authorization request submissions and inquiries in an efficient manner by adding Flexcard-based action buttons to pages.

### Required Editions

Before performing this task: [Define Provider Statuses for Authorization Requests](https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_provider_status.htm&release=264.0.0&type=5 "Track the real-time status of each authorization request from submission to approval to make timely, informed decisions on the patient's care. To help your users efficiently use Utilization Management’s workflows, define the required case statuses.")

Each Flexcard contains an action button that triggers the launch of the integrated Omniscript.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44299e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44299e67 ">To add action buttons:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44299e67 ">
              <p>Omnistudio Admin permission set</p>
              <p>AND</p>
              <p>Utilization Management Provider User permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Update on cases</p>
            </td>
          </tr>
        </tbody>
      </table>

1. Go to your home page.
2. Click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/gear_icon.png), and then select **Edit Page**.
3. In the Lightning App Builder, place a Flexcard component on the page.
4. In the Properties pane for the Flexcard, select **HealthCloudUtilizationManagementProviderAuthorizationLaunch** as the Flexcard name.
5. Activate the settings and save your changes.
    
    Your authorization coordinators now see the **Create Authorization Request** action button on their home pages, which launches the HealthCloudUtilizationManagementProviderAuthorizationRequest Omniscript process.
6. Go to the Case Lightning record page, and add the **HealthCloudUtilizationManagementProviderInquiryLaunch** Flexcard to the page layout.
    
    Your authorization coordinators now see the **Inquire Status** action button, which launches the HealthCloudUtilizationManagementProviderInquiryRequest Omniscript process.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note The predefined Omnistudio components represent a default implementation and are ready to use. However, we recommend you customize these components per your organization's requirements. To do so, save a new version of each Omniscript and clone the associated Data Mappers and Integration Procedures. Retain the settings, save the new version or clone with a different name, activate the new version or the clone, and then relink the components. Similarly, clone and activate the Flexcards that launch these Omniscripts and relink them to the corresponding new versions of the Omniscripts. Cloning ensures that you don’t face any process disruptions when predefined components are updated during automatic upgrades.

#### See Also

- [_Salesforce Help_: Manage Authorization Requests in a Provider’s Office](https://help.salesforce.com/s/articleView?id=ind.utilization_management_prior_auth_omniscript_processes&type=5&language=en_US)
- [_Salesforce Help_: Create and Submit Authorization Requests to Payers](https://help.salesforce.com/s/articleView?id=ind.utilization_management_provider_create_request&type=5&language=en_US)
- [_Salesforce Help_: Inquire About the Status of an Authorization Request](https://help.salesforce.com/s/articleView?id=ind.utilization_management_provider_inquire_request&type=5&language=en_US)