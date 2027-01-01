---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b2044fa3b9bbe7bfc7a6bf01f779a430151b59d1a145f9f3eea6e82079d82b9
title: View Tableau Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_view_tableau_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_view_tableau_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75b92b1689a68a24d935b385111fa91d24e2e9b590d8841ca27a74a7a074f85b
description: After defining visualizations on your Data 360 data in Tableau, you can view these dashboards by embedding or publishing them.
products:
  - Data 360
release: "264"
---
# View Tableau Dashboards

After defining visualizations on your Data 360 data in Tableau, you can view these dashboards by embedding or publishing them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

## Embed Your Data

Embed Tableau views into Salesforce Lightning pages using the [Tableau View Lightning web component](https://help.tableau.com/current/pro/desktop/en-us/embed_ex_lwc.htm) in Lightning Experience. When editing a Lightning page, drag the Tableau View Lightning web component onto the page and then provide the URL for the Tableau view.

## Publish Your Data

You can publish your data sources and workbooks to the Tableau server. You can share your work with the rest of your team by publishing it to Tableau Server or Tableau Online. After it’s published, you and your team can access it through your web browser or the Tableau mobile app. Publishing data sources can also help you to centralize data management.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note The Data 360 query engine supports consumer rights at query execution time. When dashboards are published, you must perform a full refresh to ensure that any changes between queries adhere to the latest assertion of consumer rights.

#### See Also

- [_Tableau Help_: Publish Data Sources and Workbooks](https://help.tableau.com/current/pro/desktop/en-us/publish_overview.htm)
- [_Tableau Help_: Embed Tableau Views into Salesforce](https://help.tableau.com/current/pro/desktop/en-us/embed_ex_lwc.htm)