---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 303448bdad9d0c163bb36b4dfc8c10342c8a2c34f166ecc7538edd8fb9a87ca1
title: Multiplay Subscription Management Personas and Required Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_mobile_subscription_management_personas_and_required_permission_sets_245064.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_mobile_subscription_management_personas_and_required_permission_sets_245064.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4a9cddb40086a068b9eb67a8baf3e9a3ed30d64f77aec91682f6a325345f277
description: Multiplay Subscription Management provides three sample personas ‑ Agent, Customer, and Guest User. These recommended personas enable you to fully experience the features and functionalities offered by Multiplay Subscription Management.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Multiplay Subscription Management Personas and Required Permission Sets

Multiplay Subscription Management provides three sample personas ‑ Agent, Customer, and Guest User. These recommended personas enable you to fully experience the features and functionalities offered by Multiplay Subscription Management.

To define a persona, you need to assign an org user with the necessary set of permissions. There are two types of permissions required for each persona:

- Managed permission sets
- Sample permissions sets and permission set groups

The sample permission set groups list the minimum permissions required by a persona to access application components. These sample permission sets provide objects, classes, and page access that can be used in conjugation with permission set licenses or managed package licenses and managed permission sets when defining personas. You can view object-level permissions for each sample permission set in [Communications Cloud Sample Permission Sets and Permission Set Groups Reference](https://help.salesforce.com/s/articleView?id=ind.comms_t_communications_cloud_sample_permission_sets_and_permission_set_groupsreference_244098.htm&release=264.0.0&type=5 "Communications Cloud provides a set of sample permission sets and permission set groups that list down the minimum permissions required by a persona to access application components. These sample permission sets provide objects, classes, and page access that can be used in conjugation with the Communications Cloud permission set licenses and managed permission sets when defining personas.").

The table below provides a detailed mapping of the personas with the required managed permissions sets and sample permission sets. The table lists Multiplay Subscription Management specific permission sets along with the common permission sets such as [CPQ, EPC, DC, and OM Permission Set Licenses and Permission Sets](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpqepcdcand_om_permission_set_licenses_and_permission_sets_250676.htm&release=264.0.0&type=5 " ") and [CLM and DocGen Permission Set Licenses and Permission Sets for CME](https://help.salesforce.com/s/articleView?id=ind.comms_clm_and_docgen_permission_set_licenses_for_cme.htm&release=264.0.0&type=5 "Permission set licenses incrementally provide user-level functionality for individual users. By assigning PSLs to users, administrators can extend a user’s entitlements. CLM and DocGen make a number of permission set licenses available for CME.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d247574e81">
            <p style="margin-bottom:0;">Persona</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d247574e87">
            <p style="margin-bottom:0;">Sample Permission Set Groups</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d247574e93">
            <p style="margin-bottom:0;">Sample Permission Sets</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d247574e81 ">
            <p style="margin-bottom:0;">Agent</p>
          </td>

          <td data-label="Sample Permission Set Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d247574e87 ">
            <p style="margin-bottom:0;">Communications Cloud Advanced User Group</p>
          </td>

          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d247574e93 "><a name="comms_t_mobile_subscription_management_personas_and_required_permission_sets_245064__uuid-f98c4c56-46c9-c6a7-5f75-639452b1f466_itemizedlist-idm1593278793955706"><!-- --></a>
            <ul id="comms_t_mobile_subscription_management_personas_and_required_permission_sets_245064__uuid-f98c4c56-46c9-c6a7-5f75-639452b1f466_itemizedlist-idm1593278793955706">
              <li>
                <p>Base:Runtime:ReadOnly</p>
              </li>

              <li>
                <p>Base:Runtime:ViewAndManageBillPayment</p>
              </li>

              <li>
                <p>CPQ:Runtime:CartOperations</p>
              </li>

              <li>
                <p>CPQ:Runtime:CPQCartUI</p>
              </li>

              <li>
                <p>CPQ:Runtime:ViewAndApplyDiscounts</p>
              </li>

              <li>
                <p>DC:Runtime:Shopping</p>
              </li>

              <li>
                <p>DocGen:Runtime:All</p>
              </li>

              <li>
                <p>EPC:ReadOnly:All</p>
              </li>

              <li>
                <p>ESM:Runtime</p>
              </li>

              <li>
                <p>MSM:Runtime:Agent</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Sample Permission Set Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d247574e87 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_sample_permission_set_groups_254103.htm&amp;release=264.0.0&amp;type=5" title="Industries Order Management permission set groups contain various bundles of permission sets and offer tailored access to functionality based on the user type or persona.">SFI_OMRuntimeUserOrder Management Sample Permission Set Groups</a>
            </p>
          </td>

          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d247574e93 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d247574e81 ">
            <p style="margin-bottom:0;">Customer</p>
          </td>

          <td data-label="Sample Permission Set Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d247574e87 ">
            <p style="margin-bottom:0;">Communications Cloud Digital Experience User Group</p>
          </td>

          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d247574e93 "><a name="comms_t_mobile_subscription_management_personas_and_required_permission_sets_245064__uuid-f98c4c56-46c9-c6a7-5f75-639452b1f466_itemizedlist-idm1593278794132814"><!-- --></a>
            <ul id="comms_t_mobile_subscription_management_personas_and_required_permission_sets_245064__uuid-f98c4c56-46c9-c6a7-5f75-639452b1f466_itemizedlist-idm1593278794132814">
              <li>
                <p>Base:Runtime:ReadOnly</p>
              </li>

              <li>
                <p>Base:Runtime:ViewAndManageBillPayment</p>
              </li>

              <li>
                <p>CPQ:Runtime:CartOperations</p>
              </li>

              <li>
                <p>DC:Runtime:Shopping</p>
              </li>

              <li>
                <p>DocGen:Runtime:All</p>
              </li>

              <li>
                <p>ESM:Runtime</p>
              </li>

              <li>
                <p>MSM:Runtime:Customer</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Sample Permission Set Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d247574e87 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_sample_permission_set_groups_254103.htm&amp;release=264.0.0&amp;type=5" title="Industries Order Management permission set groups contain various bundles of permission sets and offer tailored access to functionality based on the user type or persona.">SFI_OMRuntimeUserOrder Management Sample Permission Set Groups</a>
            </p>
          </td>

          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d247574e93 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d247574e81 ">
            <p style="margin-bottom:0;">Guest User</p>
          </td>

          <td data-label="Sample Permission Set Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d247574e87 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d247574e93 ">
            <p style="margin-bottom:0;">OmniStudio User</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Multiplay Subscription Management Agent Persona](https://help.salesforce.com/s/articleView?id=ind.comms_t_mobile_subscription_management_agent_persona_245186.htm&release=264.0.0&type=5)**  
    The Multiplay Subscription Management Agent persona allows the user to access the agent console, the underlying actions and processes, and the shopping cart and checkout process. This permission set should be assigned to service agent users.
- **[Multiplay Subscription Management Customer Persona](https://help.salesforce.com/s/articleView?id=ind.comms_t_mobile_subscription_management_customer_persona_245398.htm&release=264.0.0&type=5)**  
    The Multiplay Subscription Management Customer persona allows access to the Customer Self-service Portal of Multiplay Subscription Management, the underlying actions, and processes. By default, Multiplay Subscription Management creates this persona when you onboard a customer through the Explore and Join workflow. You don't need to explicitly create users with this persona. This section describes how this persona is used and what permissions and other access rules are assigned.