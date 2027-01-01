---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e458606bb848e05c379ad13e64caa16fef1a7cf0a37608d45a9b653a4fcc67d
title: Permissions Assigned to MSM Customer Persona
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_permissions_assigned_to_msm_customer_persona_245411.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_permissions_assigned_to_msm_customer_persona_245411.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83973c42e9d2dc3840612e2cdebb5cdb675de4b48392ffe868aacf03c9e68845
description: Multiplay Subscription Management automatically creates and assigns the required permissions set licenses, managed permission sets, and object-level permissions as recommended in the sample permission sets.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Permissions Assigned to MSM Customer Persona

Multiplay Subscription Management automatically creates and assigns the required permissions set licenses, managed permission sets, and object-level permissions as recommended in the sample permission sets.

See Also: [Multiplay Subscription Management Personas and Required Permission Sets](https://help.salesforce.com/s/articleView?id=ind.comms_t_mobile_subscription_management_personas_and_required_permission_sets_245064.htm&release=264.0.0&type=5 "Multiplay Subscription Management provides three sample personas ‑ Agent, Customer, and Guest User. These recommended personas enable you to fully experience the features and functionalities offered by Multiplay Subscription Management.")

Additionally, for the MSM Customer persona, MSM assigns the following component access to the user:

1. Multiplay Subscription Management creates a new sharing group for MSM users called MSM Access Sharing Group and adds the user to it. If the group already exists, Multiplay Subscription Management adds this user to the existing group. By default in the org that you request, Multiplay Subscription Management creates the sharing group for this persona. If you migrate Multiplay Subscription Management to your own org, you can optionally create a sharing group.
2. Multiplay Subscription Management creates a new sharing rule for each of the objects listed below for the persona:
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    This section provides the list of Objects for which you have to set the sharing rules to enable access to the Customer persona. To learn more about sharing rules and how to create them, see [Sharing Rules](https://developer.salesforce.com/docs/atlas.en-us.securityimplguide.meta/securityimplguide/security_about_sharing_rules.htm).
    
    For Omnistudio enabled orgs.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44467e75">
                  <p style="margin-bottom:0;">Object</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44467e81">
                  <p style="margin-bottom:0;">Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e75 ">
                  <p style="margin-bottom:0;">User</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e81 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e75 ">
                  <p style="margin-bottom:0;">Decision Matrix</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e81 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e75 ">
                  <p style="margin-bottom:0;">Omni DataPack</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e81 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e75 ">
                  <p style="margin-bottom:0;">Omni Data Transformation</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e81 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e75 ">
                  <p style="margin-bottom:0;">Omni Data Transformation</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e81 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e75 ">
                  <p style="margin-bottom:0;">Omni Electronic Signature Template</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e81 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e75 ">
                  <p style="margin-bottom:0;">Omni Electronic Signature Template</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e81 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e75 ">
                  <p style="margin-bottom:0;">Omni Process</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e81 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e75 ">
                  <p style="margin-bottom:0;">Omni Process</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e81 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e75 ">
                  <p style="margin-bottom:0;">Omni Process Transient</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e81 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e75 ">
                  <p style="margin-bottom:0;">OmniScript Saved Session</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e81 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e75 ">
                  <p style="margin-bottom:0;">Omni UI Card</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e81 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e75 ">
                  <p style="margin-bottom:0;">Omni UI Card</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e81 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e75 ">
                  <p style="margin-bottom:0;">Omni User Session</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e81 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e75 ">
                  <p style="margin-bottom:0;">Omni User Session</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e81 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    For OmniStudio disabled orgs.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44467e334">
                  <p style="margin-bottom:0;">Object</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44467e340">
                  <p style="margin-bottom:0;">Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e334 ">
                  <p style="margin-bottom:0;">User</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e340 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e334 ">
                  <p style="margin-bottom:0;">Omni User Session</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e340 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e334 ">
                  <p style="margin-bottom:0;">Saved OmniScript</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e340 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e334 ">
                  <p style="margin-bottom:0;">Vlocity Action</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e340 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e334 ">
                  <p style="margin-bottom:0;">Vlocity Calculation Matrix</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e340 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e334 ">
                  <p style="margin-bottom:0;">Vlocity Calculation Procedure</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e340 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e334 ">
                  <p style="margin-bottom:0;">Vlocity Card</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e340 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e334 ">
                  <p style="margin-bottom:0;">Vlocity DataRaptor Bundle</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e340 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e334 ">
                  <p style="margin-bottom:0;">Vlocity DataRaptor Map Item</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e340 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e334 ">
                  <p style="margin-bottom:0;">Vlocity OmniScript</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e340 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e334 ">
                  <p style="margin-bottom:0;">Vlocity OmniScript</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e340 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
            </tbody>
          </table>
3. Multiplay Subscription Management assigns the permission set MSM:Runtime:Customer to the user.
4. For OmniStudio enabled orgs, Multiplay Subscription Management assigns additional permission sets.
    
    - MSM Content Configuration Permission Set
    - MSM Demo Inventory Permission Set
    - Interaction Calculation
    - OmniStudio User
    - Communications Cloud Plus CC Runtime
5. For OmniStudio disabled orgs, Multiplay Subscription Management assigns additional permission sets.
    
    - MSM Content Configuration Permission Set
    - MSM Demo Inventory Permission Set
    - MSM OmniScript Objects
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
        
        Note
        
        You can find information about this permission set in your reference org.
    - Communications Cloud Plus CC Runtime
    - DocGen Runtime Community User