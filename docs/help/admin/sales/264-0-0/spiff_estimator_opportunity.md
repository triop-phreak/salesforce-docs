---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d3848006f40a995334158881ba3eac6346075d3fce10204a042ce596696a6ca
title: Finish Setting Up the Salesforce Spiff Commission Estimator for Opportunities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_estimator_opportunity.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_opportunity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 520da481c5457575a7bc2fb286a95f7d57f35b483b2134eba73cb99df4296d55
description: If you plan to use the Salesforce Spiff Commission Estimator with opportunities, complete some additional setup steps.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Finish Setting Up the Salesforce Spiff Commission Estimator for Opportunities

If you plan to use the Salesforce Spiff Commission Estimator with opportunities, complete some additional setup steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_important.png)

Important Before you begin, complete the general Spiff Commission Estimator setup steps. See [Set Up the Salesforce Spiff Commission Estimator](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_setup.htm&release=264.0.0&type=5 "To get started with the Salesforce Spiff Commission Estimator for quotes or opportunities, install the managed package and assign permissions. Additional setup steps are required depending on whether you're configuring the estimator for quotes or opportunities.").

1. **[Show Salesforce Spiff Commission Data Related List in the Opportunity Details Page](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_opportunity_related_list.htm&release=264.0.0&type=5)**  
    By default, the Salesforce Spiff Commission Estimator returns all opportunities except Closed Won Closed Lost opportunities. Customize the estimator to filter opportunities by other status values.
2. **[Create a Report for Opportunity Commissions](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_opportunity_report.htm&release=264.0.0&type=5)**  
    If you have the Salesforce Spiff Commission Admin permission set, create a Salesforce report based on the opportunities with commission data. To help you get started, the Spiff Commission Estimator provides a default custom report type, Opportunities with Spiff Estimated Commission Data.
3. **[Create a Custom Report Type for Opportunity Commissions](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_opportunity_report_type.htm&release=264.0.0&type=5)**  
    If the default custom report type, Opportunities with Spiff Estimated Commission Data, that the Salesforce Spiff Commission Estimator provides doesn't suit your needs, create your own custom report type for commission reporting. Use Opportunity as the primary object and the Spiff Commission Data custom object as the secondary object.