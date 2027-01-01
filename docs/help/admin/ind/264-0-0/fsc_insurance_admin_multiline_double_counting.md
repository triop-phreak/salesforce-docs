---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 792576262ccf5fea2901eba32733fcbf1cb1f53b00adf649eadb0dd2e6813ffd
title: Choose an Option for Metrics Calculations for Multiline Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_multiline_double_counting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_multiline_double_counting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1940f18cb0415988e0b54317addf7855596161aaf0c4b408499a20b42727885e
description: Include only parent policies or both parent and child policies in metrics calculations, depending on how premiums are populated for multiline policies. For example, if premiums are populated for child policies and also aggregated at the parent level, then include only parent policies in calculations. By default, metrics count policies and premiums at both parent and child levels.
products:
  - Financial Services
release: "264"
---
# Choose an Option for Metrics Calculations for Multiline Policies

Include only parent policies or both parent and child policies in metrics calculations, depending on how premiums are populated for multiline policies. For example, if premiums are populated for child policies and also aggregated at the parent level, then include only parent policies in calculations. By default, metrics count policies and premiums at both parent and child levels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Insurance Settings, and then select **Insurance Settings**.
2. Enable **Include Only Parent Policies When Counting Policies and Calculating Premiums**.
    
    ![Deploy Distribution Performance Reports and Dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/insurance/fsc_insurance_multiline_policies.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note This change affects all policy-related metrics on the Insurance Agent Action Items, Insurance Agent Performance Metrics, Insurance Agent Reports, Insurance Distributor Performance Metrics, and Policy components.