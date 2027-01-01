---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62407c01cdf4537d9272cdcabf05dadf2a770975982dcc7c13cd2b49c833a4ab
title: Find Flows by Tag and Review Tag Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_ala_review_tag_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_ala_review_tag_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcaa24ac9b3535aecea8c9c18a4de0847fd4c35cf1ac09c2cdfbcb88e73ec583
description: Find the flows that share a tag, and check where a tag or tag category is used before you edit or delete it. Filter or search the flows list view by tag, or review usage on the Tags tab.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Find Flows by Tag and Review Tag Usage

Find the flows that share a tag, and check where a tag or tag category is used before you edit or delete it. Filter or search the flows list view by tag, or review usage on the Tags tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Add tags to at least one flow. See [Add Tags to Flows](https://help.salesforce.com/s/articleView?id=platform.automate_ala_add_flow_tags.htm&release=264.0.0&type=5 "Add tags to flows to classify them by business domain, team, or purpose. Add tags from the flows list view, the flow details page, the Tags tab, or when you save a flow. Then filter or search the flows list view by tag to find the flows you need.").

## Filter Flows by Tag

Filter the flows list view by tag to see every flow that shares it. For example, filter for flows where Tags equals Marketing to see every flow that has the Marketing tag.

1. In the Automation app, click the **Flows** tab.
2. In the flows list view, open the **Filters** panel.
3. Click **Add Filter**, and then select the **Tags** field.
4. Select an operator, and then select the tag to filter by.
5. Save your changes.

The flows list view shows only the flows that have the tag.

## Search for Flows by Tag

Search the flows list view for a tag name to find the flows that share the tag.

1. In the Automation app, click the **Flows** tab.
2. In the search field on the flows list view , enter the tag name.

The flows list view shows only the flows that have the tag.

## Review Tag Usage

Review which flows have a tag, or which tags are in a tag category, before you edit or delete them.

1. In the Automation app, click the **Tags** tab.
2. Click the **Tags** subtab to review a tag, or click the **Tag Categories** subtab to review a category.
3. Click the name of the tag or category.
    
    The **Usage** tab opens.

For a tag, **Tagged Flows** lists every flow that has the tag. Click a flow in the list to open it. For a tag category, the **Usage** tab lists the tags in the category.