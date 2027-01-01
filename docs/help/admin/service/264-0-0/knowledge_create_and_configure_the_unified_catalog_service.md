---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b965f02b08c5c91df7107f0bca1ab90499ec6b635cfc79da7662b53ec7dca26
title: Create and Configure the Unified Catalog Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_create_and_configure_the_unified_catalog_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_create_and_configure_the_unified_catalog_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc494bd7af77db0219b5ff3faa12e8e0d3f0467f930b4b591265d46e15f11e0e
description: This task guides you through creating the service that will act as the container for your automation.
products:
  - Service Cloud
release: "264"
---
# Create and Configure the Unified Catalog Service

This task guides you through creating the service that will act as the container for your automation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR </a>Experience Cloud Sites</td></tr></tbody></table>

1. From the App Launcher, find and select **Unified Catalog**.
2. Navigate to the Services tab and click **New**.
3. Enter a Service Name (e.g., Password Reset Service) and click **Save**.
4. On the service’s configuration page, click **Data Models**.
5. Under Target Data Model, select **Case** or **Incident**.
6. Click **Attributes**.
    
    In this section, add the custom attributes that will store the data you collect from the user. For example, add a Text attribute for UserEmail.These attributes become input variables for your flows.