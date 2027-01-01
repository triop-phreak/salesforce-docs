---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 170c889e32434505e0d9940671b86ac15db42875c78cd427752ef41c7f44cb81
title: Add Multi-Site Custom Record Types to Opportunity Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_multi_site_custom_record_types_to_opportunity_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_multi_site_custom_record_types_to_opportunity_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d92fc92c0b35d80813bbcd817bcac37784aed2554800570febc27745a48c4d34
description: By default, the Salesforce opportunity record page doesn't display custom multi-site records such as service points and locations. To manage these records and create groups using them, add these records to the opportunity record page using the Lightning App Builder.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add Multi-Site Custom Record Types to Opportunity Records

By default, the Salesforce opportunity record page doesn't display custom multi-site records such as service points and locations. To manage these records and create groups using them, add these records to the opportunity record page using the Lightning App Builder.

Before You Begin

Configure your org for Industries CPQ in LWC. See [Deploy Industries CPQ in LWC with Standard OmniStudio](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_enabled.htm&release=264.0.0&type=5 "This section applies to customers who are using OmniStudio Standard with Managed package runtime turned off and OmniStudio Metadata API turned on.") or [Deploy Industries CPQ in LWC with Managed Package Omnistudio](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_disabled.htm&release=264.0.0&type=5 "This section applies to customers deploying Managed Package runtime components, regardless of whether they have an Omnistudio license. For these customers, the runtime components are added to a custom object. It also applies to customers who have an Omnistudio license and are using the standard runtime CPQ; in this case, the components are added to a standard object.").

1. From the Sales App, navigate to **Opportunities**.
2. From the list of opportunities, click an opportunity.
3. To edit the page, click **Setup** ![Setting Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/setup_icon.png) and then click **Edit Page**.
4. Click one of the tabs such as **Activity** or **Details**.
5. Add the Service Points tab and its component to the opportunity record page:
    
    - Select the component with the tabs.
        
        ![The Default CPQ Quote Record Page with the tab component selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_multisite_appbuild_select_tabs.png)
    - In the Tabs panel, click **Add Tab**.
    - Click the new tab, and from the **Tab Label** list, select **Custom**.
    - In the **Custom Label** field, enter a name, such as Service Points, and click **Done**.
    - Click the new tab to select it.
    - In the Components panel, search for cpqMultisiteServicePointContainer.
    - Drag the cpqMultisiteServicePointContainer into the new tab region.
    - Click **Save**.
6. Repeat step 5 to add the following multi-site tabs:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160251e199">
                  <p style="margin-bottom:0;">Custom Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160251e205">
                  <p style="margin-bottom:0;">Component</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d160251e199 ">
                  <p style="margin-bottom:0;">Premises</p>
                </td>

                <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d160251e205 ">
                  <p style="margin-bottom:0;">cpqMultisitePremisesContainer</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d160251e199 ">
                  <p style="margin-bottom:0;">Locations</p>
                </td>

                <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d160251e205 ">
                  <p style="margin-bottom:0;">cpqMultisiteLocationsContainer</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d160251e199 ">
                  <p style="margin-bottom:0;">Service Accounts</p>
                </td>

                <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d160251e205 ">
                  <p style="margin-bottom:0;">cpqMultisiteServiceAccountContainer</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d160251e199 ">
                  <p style="margin-bottom:0;">Subscriber Accounts</p>
                </td>

                <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d160251e205 ">
                  <p style="margin-bottom:0;">cpqMultisiteSubscriberAccountContainer</p>
                </td>

              </tr>
            </tbody>
          </table>
7. Click **Save**.
8. Activate the updated page and set it as the default page for desktops and phones:
    
    - Click **Activation...**.
    - Click **Assign as Org default**.
    - Click **Desktop and Phone**, click **Next** and click **Save**.