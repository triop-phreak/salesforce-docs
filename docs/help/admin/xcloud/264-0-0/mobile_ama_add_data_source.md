---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac1bb706ab7f5d7d66f615afed9cb72a6f55375caf5867ce291bd6b7a1f851cf
title: Add a Data Source to a Screen
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_ama_add_data_source.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_ama_add_data_source.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bae64eabaed9458fa7c5131c8048a3bee13bdea15c9364c582a44f9f78fd1ff8
description: Define the records you want available on a screen, including the object, filters, sort order, and how many records to retrieve.
release: "264"
---
# Add a Data Source to a Screen

Define the records you want available on a screen, including the object, filters, sort order, and how many records to retrieve.

A component shows live data only after its screen has a data source. Add a data source before you bind components on that screen to fields.

1. In the data tab, select the screen to add data to, and then select **Browse source manually**.
2. Enter a data source label.
    
    The label is an alias for this source. Use a distinct label for each source so that you can tell them apart. For example, you can add the same object twice with different filters, so give each one a clear name such as Active opportunities.
3. Select the object to pull records from, such as Opportunity.
4. Add filter conditions.
    
    For each condition, choose a field, an operator, and a value. When you have more than one condition, choose whether records must meet all conditions (AND) or at least one condition (OR).
5. Set the sort order by choosing a field to sort by, and then selecting ascending or descending.
6. Set how many records to retrieve, such as the first six records.
7. Save the data source.
    
    The data source is now available on the screen and ready to bind to components.

Bind a component on the screen to a field in this data source.