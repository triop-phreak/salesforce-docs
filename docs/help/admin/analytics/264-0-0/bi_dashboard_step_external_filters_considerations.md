---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b53776e339955640e384a5a44964a32735947f2baa57840e82fe90c4058a580c
title: Dashboard Compatibility Considerations for External Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_step_external_filters_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_step_external_filters_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a3c47b2d9ee94bebfa96dbf670a0869841edb90db2fe0142811f65a0d3edc31
description: Dashboards created in Summer '25 or later with external filters and targeted faceting can experience errors. These issues commonly occur from inconsistencies during sandbox-to-production org migrations or discrepancies in API versions during deployment.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Dashboard Compatibility Considerations for External Filters

Dashboards created in Summer '25 or later with external filters and targeted faceting can experience errors. These issues commonly occur from inconsistencies during sandbox-to-production org migrations or discrepancies in API versions during deployment.

## Potential Dashboard Implications

- Apply external filters is disabled and Faceting, located on the dashboard Query tab, is set to All
- Apply external filters is enabled and Faceting is set to Include, Exclude, or None

## How a Dashboard Can Break

- Sandbox-to-Production Migration:
    - Salesforce sandboxes are updated with the latest release approximately two weeks before production orgs. Developing a dashboard in a newer sandbox and then attempting to deploy it to the older production org ‌can result in errors.
- API Version Mismatch During Deployment:
    
    - Creating a dashboard in a newer Salesforce release while using an older API version to retrieve its code can lead to deployment errors.
    
    ![External filters API error.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_step_external_filters_considerations.png)

## Recommendations and Best Practices

- Dashboard errors can happen when you create or update it in Summer ‘25 or above, and use the dashboard in an older version with external filters enabled and targeted faceting.
- If you create a dashboard in an older release, such as Spring ‘25 and open it in a newer release, the dashboard will work fine. This is because external filters aren't saved in the older dashboard code unless you explicitly save the dashboard in a newer release.
- Potential errors affect the entire dashboard, not just specific dashboard widgets.