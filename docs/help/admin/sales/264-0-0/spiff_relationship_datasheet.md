---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfa891eefd4607174354915b669a5e7f2dec09b5f9219fa8abdffae852310fe6
title: Viewing Related Records from a Datasheet in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_relationship_datasheet.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_relationship_datasheet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f644f0a03717d1e77bf495d57fe56e70f85fb7d944a9d1073e726597ef725eb3
description: The View Related Records option on a record in a Salesforce Spiff datasheet shows you the record’s relationships to records on other objects. You can also access a related record from the Fields tab under Data.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Viewing Related Records from a Datasheet in Salesforce Spiff

The View Related Records option on a record in a Salesforce Spiff datasheet shows you the record’s relationships to records on other objects. You can also access a related record from the Fields tab under Data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

Hovering over a record on a datasheet shows a link icon in the leftmost column. To see the record’s relationships to records on other objects, click this icon and select **View Related Records**. For example, view the account and user records related to an opportunity.

![View a related account and user records on an opportunity from a datasheet](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_relationship_view.png)

Clicking any of these relationship names goes to a new page and creates a sample data filter for all related records.

![Sample data filter for opportunity user related records](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_relationship_related.png)

To access a related field from the left panel on the Data tab, hover over the link icon on a field for a tooltip that explains the source table and the relationship.

![Related field in the left panel of the Data tab, showing the relationship details in a tooltip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_relationship_data.png)

Related fields behave like datasheet fields and are available for reports.

To optimize memory usage, T=trace is turned off for related fields by default.