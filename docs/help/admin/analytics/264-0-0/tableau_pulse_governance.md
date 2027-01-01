---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62b7fda425cd4e55997e1f68757e36ee8f4033b5df83c245fdc78b880d105dd7
title: Pulse Governance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tableau_pulse_governance.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tableau_pulse_governance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7e183a361e764208cc21c2f90d6dd29c4b6d3655a9fdabf30b1f5cd1fb2e740
description: Pulse governance is available at the site and metric levels, and through row-level security.
products:
  - Tableau
release: "264"
---
# Pulse Governance

Pulse governance is available at the site and metric levels, and through row-level security.

- Pulse Governance at the Site Level
    - In Tableau Settings, you can choose to turn Pulse on for **all users** on the site or a **single group** of users
    - If Pulse is turned on for a single group and someone outside of that group is sent a Pulse URL, they will get a message informing them they do not have access to Pulse

![Tableau Pulse deployment window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tableau-264-0-0-production-enus/ab542e7a-61b4-4997-8d20-9e5f61c540ea/tableau/images/tableau_pulse_deployment.png)

- Pulse Governance at the Metric Level
    - Permissions for creating metric definitions
        - License Type:
            - Creator
            - Site Admin Explorer
            - Explorer (Can Publish)
        - User must have the View, Connect, and Create Metric Definitions permission capabilities for the data source
        - These users can restrict who can edit/delete metric definitions they’ve created to avoid unauthorized analysts from changing the meaning of the metric definition
    - Permissions for viewing metrics
        - All license types can view metrics but the ability to see a certain metric depends on the users’ access to the data source the metric is built on
        - One of the following must be true for a user to see a metric’s data:
            - The credentials for the data source are embedded.
            - The user's credentials are passed to the data source with single sign-on.
            - The user’s credentials are saved for the data source.
            - The data source doesn't require the user to authenticate to access the data.
- Pulse Governance using Row Level Security
    - [RLS Best Practices for Data Sources and Workbooks](https://help.tableau.com/current/server/en-us/rls_bestpractices.htm?_gl=1*15hyqkr*_ga*MjAzNDI4ODgzNy4xNzI2NDkzNzI2*_ga_8YLN0SNXVS*MTcyNjc1NjI4NC43LjEuMTcyNjc1OTI2Ni4wLjAuMA..)
    - ​​Pulse inherits the permissions from the data source, but will still respect row-level security (and/or data policy, for VConns).
    - If a user is blocked by RLS, but does have permissions for the data source, they would be able to see the name of the metric, but would receive a blank data when viewing metric detail.
    - This also applies if a direct URL link to a metric is shared with a user that has permissions to the data source, but is blocked by RLS from the data used in the metric. The link would open and show the title of the metric, but data values would be blank.

![Two Tableau Pulse windows showing filtered and unfiltered views](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tableau-264-0-0-production-enus/ab542e7a-61b4-4997-8d20-9e5f61c540ea/tableau/images/tableau_pulse_filtered_metrics.png)