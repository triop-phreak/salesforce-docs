---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dfcd217fb3909b91a9219786050f187af3c2e28e6b11082b96af94fd792f1674
title: Access Actions and Manage Interactions with the Vlocity Interaction Wrapper
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_access_actions_and_manage_interactions_with_the_vlocity_interaction_wrapper.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_access_actions_and_manage_interactions_with_the_vlocity_interaction_wrapper.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 253e2abdae742c952e0114b6d0cc6a851d55970a31f9e1ca404b44218d86918e
description: Customer Interactions support accessing all available actions on a customer interaction and completing, canceling, or resuming customer interactions with the Vlocity Interaction Wrapper component.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Access Actions and Manage Interactions with the Vlocity Interaction Wrapper

Customer Interactions support accessing all available actions on a customer interaction and completing, canceling, or resuming customer interactions with the Vlocity Interaction Wrapper component.

To configure Vlocity Actions available to the wrapper, see [Configure a Vlocity Action](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_a_vlocity_action.htm&type=5&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_important.png)

Important

To enable users to search for available actions, set the **Display On** field to All for each action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3057e54">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3057e54 ">
              <p style="margin-bottom:0;">Available beginning with Vlocity Insurance and Health Winter '20 and
                Vlocity CME Winter '20.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In your org, from the Setup menu on a record page, such as a Customer Interaction, select **Edit Page**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)
    
    Note
    
    If you add an Interaction Wrapper to an Account or Contact page, the Interaction Wrapper creates a Customer Interaction record through the Create Interaction Integration Procedure.
2. From the Lightning Components pane, find the Vlocity Interaction Wrapper component from the list of **Custom - Managed** components and drag it to page canvas.
    
    ![Interaction Wrapper Component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/interaction_wrapper_component.png)
3. Click **Save**.
4. To perform actions related to the customer interaction, on a customer interaction record page, click in the search field of the Vlocity Interaction Wrapper component, and from the list of actions, select an action to perform
    
    ![Interaction Wrapper Component Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/interaction_wrapper_component_actions.png)
5. To manage the customer interaction, perform the following tasks:
    
    1. On a customer interaction record page, click the red phone icon next to the search field.
        
        ![Interaction Wrapper Component Close Interaction](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/interaction_wrapper_component_close_interaction.png)
    2. To add a summary of the interaction, enter text in the **Summary (optional)** field.
    3. In the **Tasks Performed** column, view the list of tracking events submitted during the interaction and organized by object. See [Cards Framework Event Tracking](https://help.salesforce.com/s/articleView?id=xcloud.os_cards_framework_event_tracking.htm&type=5&language=en_US). To refresh the tracked events, click the arrow button next to the **Tasks Performed** label.
        
        ![Interaction Wrapper Component refresh tasks performed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/interaaction_launcher_categorize_tasks.png)