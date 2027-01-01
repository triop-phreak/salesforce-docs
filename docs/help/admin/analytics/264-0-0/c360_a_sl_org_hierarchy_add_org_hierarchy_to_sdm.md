---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50deae8dc87823c5d61e82a27acfbe3e0a41586f9a7faafb6570a0a7cad32717
title: Add an Organizational Hierarchy to a Semantic Model (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_org_hierarchy_add_org_hierarchy_to_sdm.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_org_hierarchy_add_org_hierarchy_to_sdm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3266165fe9b9d268465e3033649820d0d5b5f5e2af933146c8bb9e95cc9b270e
description: Add an organizational hierarchy to your semantic model to answer hierarchy-related analytics questions across your company's reporting structure such as "What's my team's revenue?" or "How is my region performing?", without requiring separate metric definitions for each level.
products:
  - Data 360
release: "264"
---
# Add an Organizational Hierarchy to a Semantic Model (Beta)

Add an organizational hierarchy to your semantic model to answer hierarchy-related analytics questions across your company's reporting structure such as "What's my team's revenue?" or "How is my region performing?", without requiring separate metric definitions for each level.

Before you can use organizational hierarchies in Tableau Semantics, complete these steps:

- **Configure hierarchies in Salesforce**: Set up at least one organizational hierarchy (Role or Manager) in your Salesforce org User settings.
    
    - Role Hierarchy: See [Create a User Role](https://help.salesforce.com/s/articleView?id=platform.admin_roles.htm&type=5&language=en_US).
    - Manager Hierarchy: See [Assign Managers for Users](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_manager_for_payments.htm&type=5&language=en_US).
- Set up a Salesforce CRM connector: Before ingesting data, configure a Salesforce CRM connector to connect your Salesforce org to Data 360. For more information, see [Data Governance and Sharing in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_governance.htm&type=5&language=en_US) and [Salesforce CRM Connector.](https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_crm_connector.htm&type=5&language=en_US)
- Ingest hierarchies into Data 360: Configure Data 360 to ingest the organizational hierarchies from your Salesforce org. This populates hierarchy logic in the User and UserRole DMOs. For more information, see [Ingest Hierarchical Data](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_ingest_hierarchy_data.htm&type=5).
- Confirm the organizational hierarchy option is available: In your semantic model, click **New** and verify that **Organizational Hierarchy** is listed. You can then add it as a logical view object in the semantic model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note Organizational Hierarchies in Tableau Semantics is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

1. In Tableau Semantics, open the semantic model you want to edit.
2. On the Model canvas, click **New** and select **Organizational Hierarchy**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)
    
    Note Organizational Hierarchy appears as an option only after you've ingested at least one hierarchy into Data 360. If you don't see it, complete the prerequisites first.
3. Choose either **Role** or **Manager** hierarchy from the available options.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)
    
    Note : Only hierarchies configured in your Salesforce org appear in the list. You can add one hierarchy type per semantic model.
4. Review the available fields from the selected hierarchy and select the fields you want to include.
    
    ![Select Organizational Hierarchy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/sl_org_hierarchy_select.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)
    
    Note Grayed-out fields are required and cannot be deselected.
5. Click **Next** to add the hierarchy to your model.
6. Enter a name, API name, and an optional description for the new hierarchy.
7. Choose **Save**.
    
    ![Newly Created Organizational Hierarchy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/sl_org_hierarchy_view.png)
    
    The organizational hierarchy appears as a new object (logical view) on the model canvas. You can manually create relationships to connect it with other data objects as needed.
8. In the left field panel, expand the **Organizational Hierarchy** object to view the list of fields.
    
    ![Organizational Hierarchy Logical View with Object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/sl_org_hierarchy_view_objects.png)
9. Locate your hierarchy (for example, "Manager") and expand it to view its fields.
10. To add or remove fields, hover over the hierarchy type and click **More options** ().
11. Save the semantic model.

After you add an organizational hierarchy, to preview your hierarchy data, click **Test Model**. Verify that level columns and user hierarchy fields are populated correctly.