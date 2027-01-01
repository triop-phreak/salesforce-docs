---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05f9405c28eaf556786c6ee76833ca80243fcd22d11cf1553c4a75b68530ad6e
title: Create a Patient Relationship Graph from a Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_actionable_relationship_center_patient_relationship_graph.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_actionable_relationship_center_patient_relationship_graph.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fb2c7ae923cf9a53586fa7d4ecb1bff1008b2dcaeaf38f22f1852441035ed1b
description: Use the patient relationship template in Actionable Relationship Center (ARC) to create a graph that show a patient’s relationships to households, care plans, and other accounts.
products:
  - Health
release: "264"
---
# Create a Patient Relationship Graph from a Template

Use the patient relationship template in Actionable Relationship Center (ARC) to create a graph that show a patient’s relationships to households, care plans, and other accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d244452e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d244452e60 ">To access Health Cloud Objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d244452e60 "> Health Cloud Foundation</td>

          </tr>
        </tbody>
      </table>

1. Create a patient relationship graph from a template.
    1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then select **Actionable Relationship Center**.
    2. Select **New Relationship Graph**.
    3. On the Default Templates tab, select **Patient Relationships**.
    4. Click **Create Graph**.
    5. Enter a label. We suggest Patient Relationship.
    6. Keep the default developer name.
    7. Select a graph type.
    8. **Save** your work.
2. Add the patient relationship graph to a patient account record page.
    1. From Setup, in the Quick Find Box, enter Lightning App Builder, and then select **Lightning App Builder**.
    2. Click **Edit** next to the page for your patient person account record.
    3. To create a tab for the relationship graph, select the details area, and click **Add Tab** in the Properties.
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