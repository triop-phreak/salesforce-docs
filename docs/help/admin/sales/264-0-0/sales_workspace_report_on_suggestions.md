---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 585c893a95366b46b066f3026e334f3f2534df74e8caed9b4e20bcf7faefd669
title: Report on Signals Performance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_workspace_report_on_suggestions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_workspace_report_on_suggestions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54b2aa0027dc87225cb18baff2f937c08ca64368f96e9dc904b703bd8bc74d5d
description: See which signals your sellers act on and which ones they dismiss, so that you can improve the guidance that Sales Workspace gives them.
products:
  - Sales Cloud
release: "264"
---
# Report on Signals Performance

See which signals your sellers act on and which ones they dismiss, so that you can improve the guidance that Sales Workspace gives them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> editions with the Sales Foundation add-on.</td></tr></tbody></table>

Users who run your reports need access to the PrioritizedRecommendation and PrioritizedRecommendationItem objects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note The same objects are available through the REST API, so you can query signal data directly or feed it into another system instead of reporting on it in Salesforce.

A signal that sellers keep dismissing is telling you something. Reporting on signals activity shows you which types earn action and which ones add noise, including the custom signals that you built.

1. From Setup, in the Quick Find box, enter Report Types and select it.
2. Click **New Custom Report Type**.
3. For the primary object, select **Prioritized Recommendations**.
4. Name the report type, choose a category to store it in, and set its deployment status.
5. Relate **Prioritized Recommendation Items** to the primary object.
    
    Choose whether to include only records that have related items, or all records regardless of whether related items exist.
6. Add the fields that you want available in reports, and save.