---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c0c8ce30fdf2a063d94501f98fb5db0b8fc693310d1c2078710275ccbdfe067
title: Add Multisite Custom Record Types to Industries CPQ in LWC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_multisite_custom_record_types_to_industries_cpq_in_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_multisite_custom_record_types_to_industries_cpq_in_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c11c093a3e39cd6182168167efbba49d04a7b5fa05dbba0712b18b108d0e0602
description: To use the Lightning Web Components interface for Industries CPQ, create UI containers for the group member types that Industries CPQ support by default. The group member types include quote records, service accounts, and subscriber accounts. Also, make the Opportunity field visible to users.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add Multisite Custom Record Types to Industries CPQ in LWC

To use the Lightning Web Components interface for Industries CPQ, create UI containers for the group member types that Industries CPQ support by default. The group member types include quote records, service accounts, and subscriber accounts. Also, make the Opportunity field visible to users.

Before You Begin:

Configure your org for LWC CPQ. See [Deploy Industries CPQ in LWC with Standard OmniStudio](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_enabled.htm&release=264.0.0&type=5 "This section applies to customers who are using OmniStudio Standard with Managed package runtime turned off and OmniStudio Metadata API turned on.") or [Deploy Industries CPQ in LWC with Managed Package Omnistudio](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_disabled.htm&release=264.0.0&type=5 "This section applies to customers deploying Managed Package runtime components, regardless of whether they have an Omnistudio license. For these customers, the runtime components are added to a custom object. It also applies to customers who have an Omnistudio license and are using the standard runtime CPQ; in this case, the components are added to a standard object.").

1. From the Setup app, open the Lightning App Builder.
2. Find the Default CPQ Quote Record Page, and click **Edit**.
3. Add the Flexcard with the name, cpqMultisiteLocationsContainer to the CPQ quote records.
    
    - Select the component with the tabs.
        
        ![The Default CPQ Quote Record Page with the tab component selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_multisite_appbuild_select_tabs.png)
    - In the Tabs panel, click **Add Tab**.
    - Click the new tab, and from the **Tab Label** list, select **Custom**.
        
        ![An example of the Custom menu item selected for the Tab Label and Locations entered for the Custom Label name.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_multisite_appbuild_add_tab.png)
    - in the **Custom Label** field, enter a name, such as Locations, and click **Done**.
    - Click the new tab to select it.
    - In the Components panel, search for cpqMultisiteLocationsContainer.
    - Drag the cpqMultisiteLocationsContainer into the new tab region.
        
        ![cpqMultisiteLocationsContainer shown in the Components panel with an arrow that shows dragging into the new tab region.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq__lwc__multisite__appbuild__drop_comp.png)
    - Click **Save**.
4. Repeat above steps to add the cpqMultisiteServiceAccountContainer component to the CPQ quote records.
    
    - In the **Custom Label** field, enter a name, such as Service Accounts.
    - In the Components panel, search for cpqMultisiteServiceAccountContainer
5. Repeat above steps to add the cpqMultisiteSubscriberAccountContainer component to the CPQ quote records.
    
    - In the **Custom Label** field, enter a name, such as Subscriber Accounts.
    - In the Components panel, search for cpqMultisiteSubscriberAccountContainer.
6. Repeat above steps to add the cpqMultisitePremisesContainer component to the CPQ quote records.
    
    - In the **Custom Label** field, enter a name, such as Premises.
    - In the Components panel, search for cpqMultisitePremisesContainer.
7. From the Lightning App Builder, find the Default CPQ Order Record Page, and click **Edit**.
8. Repeat above steps for the order records.
9. Make the OpportunityId field visible to users.
    
    - From Setup, search for and open Object Manager.
    - From the objects list, open the Order object.
        
        ![The Object Manager app with order in the search and the Order object highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq__lwc__multisite_objmgr_order.png)
    - Click **Fields & Relationships** for Order.
    - Enter opportunity in the quick box.
        
        ![In the Fields & Relationships for the Order object the Opportunity field is highlighted. Its field name OpportunityId is highlighted, too.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq__lwc__multisite_objmgr_opportunity.png)
    - Click the Opportunity field with the OpportunityId field name.
    - Click **View Field Accessbility**.
    - From the field accessibility list, select **Opportunity**.
        
        ![The Opportunity field is highlighted from the accessibility menu list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq__lwc__multisite_access_opportunity_select.png)
    - For a profile that uses multi-site quotes and orders, click **Hidden** in the Group Cart column.
        
        ![In the Opportunity field accessibility list, the Group Cart column is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq__lwc__multisite_profile_access.png)
    - On the Access Settings page, select **Visible** for the profile, and click **Save**.
        
        ![In the Opportunity field page, the Visible checkbox is selected, and the Save button is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_multisite_visibility_select.png)
        
        The field is visible though it shows as Hidden for the profile.

Related Information:

- [Multi-Site Quote and Order Capture](https://help.salesforce.com/s/articleView?id=ind.comms_multi_site_quote_and_order_capture.htm&language=en_US)
- [Deploy Industries CPQ in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_enabled.htm&language=en_US)