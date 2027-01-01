---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cef67fffcda31d97ea7418e86d8a0f25cce2d0365c176ac99c656b9303c76021
title: Add the Personalization Data Action Element to a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_salesforce_sales_service_cloud_mgd_pkg_automate_pers_action_element_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_mgd_pkg_automate_pers_action_element_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a27e008e646720b8a2346ce52e0a6a228832d142f3316950867d2c51b272f06
description: Create an action element that maps how to send data to a specific Personalization dataset after changes to a record occur.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Add the Personalization Data Action Element to a Flow

Create an action element that maps how to send data to a specific Personalization dataset after changes to a record occur.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Premium edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19791e54">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19791e54 ">To add an Action element to a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19791e54 ">A role with permissions to access and work with action flows</td>

          </tr>
        </tbody>
      </table>

Before adding the Personalization Data Action Element to a flow, make sure to set up your environment as described in [Personalization for Sales and Service Cloud Integration Setup](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_connector_prereqs.htm&release=264.0.0&type=5 "Before configuring Personalization experiences, make sure to set up your environment by completing these prerequisites in order.").

Make sure to provide non-administrator users with proper Apex class access permissions for working with the Personalization Data Action flow element. For more information, see [Set Apex Class Access from Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_apex_access.htm&language=en_US).

When adding the Personalization data action element to a flow, also keep the following in mind:

- To save the action element, you must map a **Value** and **Attribute** pair for at least one Identity.
- Mapping any **Value** and **Attribute** pairs for user attributes or profile objects is optional.
- Values are sourced from Sales or Service Cloud. Value data is sent to its associated Attribute or Object Type destination in Personalization when the flow is triggered. Attributes and object types are sourced from the Personalization dataset that you select.

1. If you’re modifying an existing Record-Triggered flow, open Flow Builder, and then open the flow you want to modify.
2. Under the Run Asynchronously branch of the flow, and after any other Get Records or Assignment elements, click the Add Element option (![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_add_icon.png)).
3. Under **Interaction**, select the **Action** flow element.
4. In the left pane, click **Personalization**.
5. Click the **Action** field in the right panel and select the **Automate Data Sent for Personalization** action.
6. Give the new Action element a label. The element assigns an API Name value for the element.
    
    ![Screen capture of a new Personalization data action element showing the top section from the label field to the dataset dropdown menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_data_action_element_label_to_dataset.png)
7. (Optional) Provide a description for the element.
8. Provide an **Interaction Name**. This value identifies the flow action within Marketing Cloud Personalization and enables more streamlined segment creation based on events coming from Sales and Service Cloud.
9. From the **Dataset** dropdown menu, select a Personalization dataset.
10. In the **Identities** section, map Sales or Service Cloud values to their respective Personalization attributes. The identity value either resolves to an existing Named Individual Profile, or creates a New Named Individual profile.
    
    ![Screen capture of a new Personalization data action element showing the Identities section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_data_action_element_identities_section.png)
11. (Optional) In the **User Attributes** section, click **Add Attribute**, and then map Sales or Service Cloud values to their respective Personalization attributes.
    
    ![Screen capture of a new Personalization data action element showing the User Attributes section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_data_action_element_user_attributes_section.png)
12. (Optional) In the **Profile Objects** section, click **Add Profile Object**, and then map Sales or Service Cloud ID values to their respective profile object types.
    
    ![Screen capture of a new Personalization data action element showing the Profile Objects section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_data_action_element_profile_objects_section.png)
13. (Optional) Add profile object attributes by mapping their Sales or Service Cloud values to their respective Personalization attributes.
14. (Optional) If an Asynchronous Apex process handles the creation or update of records and fields that trigger the Record-Triggered Flow, select **Increase Batch Size** to change the batch processing limit from 25 to 100 records per transaction.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note This increased processing limit matches the Apex limit of 100 total callouts (HTTP requests or web services calls) in a transaction. It improves performance but results in the removal of runtime validation for datasets, attributes, and profile objects. For more information, see the developer documentation: [Apex Governor Limits](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm).
15. Click **Done** to save your changes.

#### See Also

- [Mapping Values From Sales and Service Cloud to Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_mgd_pkg_automate_mapping.htm&release=264.0.0&type=5 "Using the Personalization action element, you select a dataset to send Sales and Service Cloud data to. You can then map data from Sales and Service Cloud to identities, user attributes, and profiles to attributes or profile object types in the Personalization dataset.")
- [Sales to Service Cloud Use Cases](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_use_case_sales_service.htm&language=en_US)