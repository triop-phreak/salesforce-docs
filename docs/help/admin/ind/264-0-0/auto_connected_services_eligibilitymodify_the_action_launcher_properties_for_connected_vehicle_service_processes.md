---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edfb17da8bd1bb9d8e99e72cc80e8d98eb0fd95ef0538a28966ceb5a627f4f3e
title: Modify the Action Launcher Properties for Connected Vehicle Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_connected_services_eligibilitymodify_the_action_launcher_properties_for_connected_vehicle_service_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibilitymodify_the_action_launcher_properties_for_connected_vehicle_service_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dbd641a4fd6777ef229d767ef59c40b0a7c8d335c7e474ec1fad95301ad4c3f
description: To show your users the qualified service process products on a Vehicle record, specify the service catalog and expression set names in the properties of the Action Launcher component. Your service agents can search and invoke service process products from the Action Launcher. The Action Launcher displays all service processes that are defined by using Service Process Studio and cataloged by using Product Catalog Management.
products:
  - Automotive
release: "264"
---
# Modify the Action Launcher Properties for Connected Vehicle Service Processes

To show your users the qualified service process products on a Vehicle record, specify the service catalog and expression set names in the properties of the Action Launcher component. Your service agents can search and invoke service process products from the Action Launcher. The Action Launcher displays all service processes that are defined by using Service Process Studio and cataloged by using Product Catalog Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76801e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76801e63 ">To modify the properties in the Action Launcher:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76801e63 ">
              <p>Industry Service Excellence</p>
              <p>AND </p>
              <p style="margin-bottom:0;">Product Catalog Management
                Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Edit the record page of a Vehicle in Lightning App Builder.
2. Drag the Action Launcher component onto the page.
3. In the component properties pane, enter these details.
    1. For Action Launcher Configuration, select **Service catalog**.
    2. For Service Catalog, select **ServiceProcessesProductsCatalog**.
    3. For Expression Set, select **RemoteActionQualificationProcedure**.
4. Save your changes.
5. To activate the page, click **Activation**.