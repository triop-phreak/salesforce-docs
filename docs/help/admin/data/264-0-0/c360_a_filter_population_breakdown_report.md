---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84c68df4114383b611e118f14e18d9182a0b3506603ea5896eb481d6afe13576
title: View Filter Population Breakdown
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_filter_population_breakdown_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_filter_population_breakdown_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c820343a5a871c22ccd6e3e7ba62fc7b534feba8bed2f7011c4c70041d8f6d16
description: After you start a report, open it to see how each Include and Exclude filter changes the audience, from the first filter through the final count.
products:
  - Data 360
release: "264"
---
# View Filter Population Breakdown

After you start a report, open it to see how each Include and Exclude filter changes the audience, from the first filter through the final count.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

After you start a report generation, click **View Population Breakdown**. A report opens in a new browser page.

The report shows the status and has a table with three columns that explain your segment step by step.

**Attributes and Filters**

Shows each container (for example, Individual or Campaign Member) and its filters.

**Individual Filter Population**

Shows how many people match that filter by itself.

**Cumulative Filter Population**

Shows the running audience count as filters are applied from top to bottom.

The rows are grouped into two sections. **Include** filters build your audience. **Exclude** filters remove people from that audience.

**Final Count** shows the segment population after all Include and Exclude filters are applied. This count matches the final population in Segment Builder.