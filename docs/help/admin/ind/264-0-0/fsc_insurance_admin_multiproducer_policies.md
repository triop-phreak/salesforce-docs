---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74614f2a7b17a5cd5e50275f4e7ece5f5f54a17687587b5e7de94d9262ff4f64
title: Include Multi-Producer Policies in Metrics and Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_multiproducer_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_multiproducer_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18406b70b535d694c3e2c5a292be74aa64f6eb0e397e8b74f7fef87b6f3cafcc
description: Include policies with multiple producers in your calculations to ensure that metrics and charts show accurate policy and premium figures. By default, the policy-related metrics and charts include only the policies that are assigned to single producers.
products:
  - Financial Services
release: "264"
---
# Include Multi-Producer Policies in Metrics and Charts

Include policies with multiple producers in your calculations to ensure that metrics and charts show accurate policy and premium figures. By default, the policy-related metrics and charts include only the policies that are assigned to single producers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. On the home page or the record page, from Setup, select **Edit Page**.
2. Click anywhere on the component that contains the metrics or charts to select it.
    
    Here are the components that include policy-related metrics or report charts:
    
    - Insurance Distributor Performance Metrics
    - Insurance Agent Performance Metrics
    - Insurance Agent Action Items
    - Insurance Agent Reports
3. In the Properties pane, select **Include policies with multiple producers**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Select this option only if you use the Producer Policy Assignment object to map both a single producer to a policy and multiple producers to a policy. After you select this option, metric and chart calculations use only the mappings from the Producer Policy Assignment object. They ignore the lookup from the Insurance Policy object to the Producer object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note This option is not available for the Distributor Performance Dashboard. The reports on the Distributor Performance Dashboard always include the policies with multiple producers.
4. Save your changes.