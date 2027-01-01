---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c0ed97ad08c2d518f5136a54ea38fd1f271d8a264cc45c3ac73a5f01242ce47
title: Create a Practitioner Relationship Graph Using a Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_actionable_relationship_center_practitioner_relationship_graph.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_actionable_relationship_center_practitioner_relationship_graph.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c3a6baad68334e0ddab5d0e32fb07f7cf867c0eb49ae1af50950ce32b64ae4b
description: Use the healthcare practitioner relationship template in Actionable Relationship Center (ARC) to create a graph that shows a practitioner’s relationships to facilities, provider NPIs, provider specialties, certifications, and business licenses.
products:
  - Health
release: "264"
---
# Create a Practitioner Relationship Graph Using a Template

Use the healthcare practitioner relationship template in Actionable Relationship Center (ARC) to create a graph that shows a practitioner’s relationships to facilities, provider NPIs, provider specialties, certifications, and business licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43904e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43904e60 ">To access Health Cloud Objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43904e60 ">Health Cloud Foundation</td>

          </tr>
        </tbody>
      </table>

These instructions assume that you have set up person accounts for providers. If you have set up contact records for providers, create a Contact Relations graph and add it to the contact record page instead.

1. Create a practitioner relationship graph from a template.
    1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then select **Actionable Relationship Center**.
    2. Select **New Relationship Graph**.
    3. On the Default Templates tab, select **Healthcare Practitioner**.
    4. Click **Create Graph**.
    5. Enter a label. We suggest Practitioner Relationship.
    6. Keep the default developer name.
    7. Select a graph type.
    8. **Save** your work.
2. Add the provider relationship graph to a provider account record page.
    1. From Setup, in the Quick Find Box, enter Lightning App Builder, and then select **Lightning App Builder**.
    2. Click **Edit** next to the page for your provider person account record.
    3. To create a tab for the relationship graph, select the details area, and click **Add Tab**.
    4. Select the tab label **Relationships**.
    5. On the details area, select the Relationships tab.
    6. From the component list select **ARC Relationship Graph** and drag it to the Relationships tab.
    7. Enter a label. We suggest Relationship Graph.
    8. For the graph name, select the graph you created.
    9. **Save** your work.
    10. **Activate** the page if the page is not already activated.

#### See Also

- [_Salesforce Help_: Use Default Templates in ARC](https://developer.salesforce.com/docs/atlas.en-us.242.0.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_arc_admin_default_templates.htm)
- [_Salesforce Help_: Customize Record Pages Using ARC Components](https://developer.salesforce.com/docs/atlas.en-us.242.0.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_arc_customize_pages_arc_components.htm)