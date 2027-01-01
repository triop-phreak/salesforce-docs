---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3c267825f6b81c7e832440ed75487c0318fb0b2c0863b65e808c73ddbfcb246
title: Data Requirements for Caseworker Productivity Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_caseworker_productivity_data_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_caseworker_productivity_data_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1119825226e51dce2feae55da91311140d7eb069d41758d1169833203a055b1
description: Understand the data that caseworker productivity analytics uses in your Public Sector org.
products:
  - Public Sector
release: "264"
---
# Data Requirements for Caseworker Productivity Analytics

Understand the data that caseworker productivity analytics uses in your Public Sector org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Public Sector provides caseworker productivity analytics for two specific applications: Benefit Management and Investigative Case Management, with varying data requirements for each.

## Data Requirements for Benefit Management

The Workload Management Analytics and Case Analytics dashboards show metrics, charts, and widgets based on two datasets, PSS Benefit Management and PSS Workload Management, and two recipes, PSS Trending Recipe and PSS Workload & Benefits Management Recipe.

The datasets and recipes use information stored in these objects.

- Account
- Benefit
- Benefit Assignment
- Benefit Disbursement
- Care Plan
- Case
- Goal Assignment
- Goal Definition
- Individual Application
- Party Relationship Group
- Program
- Program Enrollment
- Public Complaint
- Referral

Make sure that the objects have records to populate the metrics, charts, and widgets in the dashboards.

## Data Requirements for Investigative Case Management

The Workload Management Caseworker Productivity and Case Analytics dashboards show metrics, charts, and widgets based on the PSS Workload Management dataset, and two recipes, PSS Trending Recipe and PSS Workload & Benefits Management Recipe.

The dataset and recipes use information stored in these objects.

- Account
- Case
- Complaint Case
- Individual Application
- Referral
- User

Make sure that the objects have records to populate the metrics, charts, and widgets in the dashboards.