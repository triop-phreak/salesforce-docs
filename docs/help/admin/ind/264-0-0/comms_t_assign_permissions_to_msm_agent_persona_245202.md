---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc967d8f1f77e41c943239054222f606d443fa497b290561d7e16d261e017622
title: Assign Permissions to MSM Agent Persona
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_assign_permissions_to_msm_agent_persona_245202.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_assign_permissions_to_msm_agent_persona_245202.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd847e399ead1cee2eedde5970cb5a35935faeda7efbb4c3883598a6ed5a33c7
description: To create a user with a service agent persona, you must assign the required permissions set licenses, managed permission sets, and object-level permissions as recommended in the sample permission sets.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Assign Permissions to MSM Agent Persona

To create a user with a service agent persona, you must assign the required permissions set licenses, managed permission sets, and object-level permissions as recommended in the sample permission sets.

See Also:[Multiplay Subscription Management Personas and Required Permission Sets](https://help.salesforce.com/s/articleView?id=ind.comms_t_mobile_subscription_management_personas_and_required_permission_sets_245064.htm&release=264.0.0&type=5 "Multiplay Subscription Management provides three sample personas ‑ Agent, Customer, and Guest User. These recommended personas enable you to fully experience the features and functionalities offered by Multiplay Subscription Management.").

For the MSM Agent persona, verify if the following component access is assigned to the user:

1. Go to **Setup**, and open **Public Groups**. Optionally create a new sharing group for MSM users called MSM Access Sharing Group and add the user to it. If the group already exists, add this user to the existing group. By default in the org that you request, Multiplay Subscription Management creates the sharing group for this persona. If you migrate Multiplay Subscription Management to your own org, you can optionally create a sharing group.
2. Go to **Setup**, and open **Sharing Settings**. Create a new sharing rule for each of the objects listed depending on your type of org. If the rule already exists because you created it for this or a different persona, you don't need to create the rule again.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    This section provides the list of Objects for which you have to set the sharing rules to enable access to the Service Agent persona. To learn more about sharing rules and how to create them, see [Sharing Rules](https://developer.salesforce.com/docs/atlas.en-us.securityimplguide.meta/securityimplguide/security_about_sharing_rules.htm).
    
    For Omnistudio enabled orgs.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d346716e88">
                  <p style="margin-bottom:0;">Object</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d346716e94">
                  <p style="margin-bottom:0;">Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e88 ">
                  <p style="margin-bottom:0;">User</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e94 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e88 ">
                  <p style="margin-bottom:0;">Decision Matrix</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e94 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e88 ">
                  <p style="margin-bottom:0;">Omni DataPack</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e94 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e88 ">
                  <p style="margin-bottom:0;">Omni Data Transformation</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e94 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e88 ">
                  <p style="margin-bottom:0;">Omni Data Transformation</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e94 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e88 ">
                  <p style="margin-bottom:0;">Omni Electronic Signature Template</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e94 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e88 ">
                  <p style="margin-bottom:0;">Omni Electronic Signature Template</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e94 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e88 ">
                  <p style="margin-bottom:0;">Omni Process</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e94 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e88 ">
                  <p style="margin-bottom:0;">Omni Process</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e94 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e88 ">
                  <p style="margin-bottom:0;">Omni Process Transient</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e94 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e88 ">
                  <p style="margin-bottom:0;">OmniScript Saved Session</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e94 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e88 ">
                  <p style="margin-bottom:0;">Omni UI Card</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e94 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e88 ">
                  <p style="margin-bottom:0;">Omni UI Card</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e94 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e88 ">
                  <p style="margin-bottom:0;">Omni User Session</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e94 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e88 ">
                  <p style="margin-bottom:0;">Omni User Session</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e94 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d346716e347">
                  <p style="margin-bottom:0;">Object</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d346716e353">
                  <p style="margin-bottom:0;">Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e347 ">
                  <p style="margin-bottom:0;">User</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e353 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e347 ">
                  <p style="margin-bottom:0;">Omni User Session</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e353 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e347 ">
                  <p style="margin-bottom:0;">Saved OmniScript</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e353 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e347 ">
                  <p style="margin-bottom:0;">Vlocity Action</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e353 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e347 ">
                  <p style="margin-bottom:0;">Vlocity Calculation Matrix</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e353 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e347 ">
                  <p style="margin-bottom:0;">Vlocity Calculation Procedure</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e353 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e347 ">
                  <p style="margin-bottom:0;">Vlocity Card</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e353 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e347 ">
                  <p style="margin-bottom:0;">Vlocity DataRaptor Bundle</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e353 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e347 ">
                  <p style="margin-bottom:0;">Vlocity DataRaptor Map Item</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e353 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e347 ">
                  <p style="margin-bottom:0;">Vlocity OmniScript</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e353 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e347 ">
                  <p style="margin-bottom:0;">Vlocity OmniScript</p>
                </td>

                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d346716e353 ">
                  <p style="margin-bottom:0;">Read Only</p>
                </td>

              </tr>
            </tbody>
          </table>
3. For OmniStudio enabled orgs, assign additional permission sets.
    
    - MSM Content Configuration Permission Set
    - MSM Demo Inventory Permission Set
    - Interaction Calculation
    - OmniStudio User
    - Communications Cloud Plus Runtime
4. For OmniStudio disabled orgs, assign additional permission sets.
    
    - MSM Content Configuration Permission Set
    - MSM Demo Inventory Permission Set
    - MSM OmniScript Objects
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
        
        Note
        
        You can find information about this permission set in your reference org.
    - Communications Cloud Plus Runtime