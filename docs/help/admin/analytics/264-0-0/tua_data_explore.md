---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c3cc7183b37bcb52451fb291bc578ba45fb9be4e371db56273f94a29d45b1c3
title: Visualize Your Data in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_explore.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_explore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9c3e1adeb8a6e9e74fcda78e28239a280cf8e0d37979e9cbed9d2805e2badff
description: Go beyond static preview and interact directly with your data to uncover insights and patterns.
products:
  - Tableau Next
release: "264"
---
# Visualize Your Data in Tableau Next

Go beyond static preview and interact directly with your data to uncover insights and patterns.

Interact directly with your data on DLOs and DMOs. You can also review the data profile of external tables in a live connection directly, before creating a data lake object.

- Find patterns and outliers in your values.
- Discover connections between related data points.
- Review individual rows to validate summarized data.
- Identify missing values within your dataset.
- Classify data by using distinct entries.
- View the assigned data type for each field.
- Hide or show fields to optimize your data perspective.

Choose from these views to explore your data:

- Profile view: See data columns as colored bars that summarize data distributions, values, and nulls. Select values to include them, exclude them, or highlight relationships.
- Data grid view: View row-level details in a spreadsheet-like format. This view synchronizes with the profile pane for consistency.
- List view: Show or hide fields to simplify your view.

1. From the Tableau Next Home page, click **+Add**, and then select **Data**.
2. Create a workspace, or select an existing workspace.
3. Add your data by using one of these methods.
    
    - To add an existing DLO or DMO, select the data object, and then click **Add**. Go to the **Data Objects** section, and then click the DLO or DMO to open it directly and begin exploring.
        
        ![The Tableau Next interactive environment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_tn_data_lens.png)
    - To add data from a connection, select an existing data connection or create one, and then click **Add**. Go to the **Data Connections** section, select the data connection, and then expand it. Click any external table or DLO to view its data profile directly. After you review the profile and identify the right table, create a data lake object for detailed analysis.
        
        ![The Tableau Next interactive environment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_tn_data_explore.png)