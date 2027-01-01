---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e90a1be9ed8fc23f66f3efa5e19e5f67e5795961f18adbcb542ff1bf1118444
title: Finish Setting Up the Salesforce Spiff Comission Estimator for Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_estimator_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0618becc0ebd3bd6d590f3d42d47dfa537d975ca4ed49135c2089f6f67192d16
description: If you plan to use the Salesforce Spiff Commission Estimator with quotes, complete some additional setup steps.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Finish Setting Up the Salesforce Spiff Comission Estimator for Quotes

If you plan to use the Salesforce Spiff Commission Estimator with quotes, complete some additional setup steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_important.png)

Important Before you begin, complete the general Spiff Commission Estimator setup steps. See [Set Up the Salesforce Spiff Commission Estimator](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_setup.htm&release=264.0.0&type=5 "To get started with the Salesforce Spiff Commission Estimator for quotes or opportunities, install the managed package and assign permissions. Additional setup steps are required depending on whether you're configuring the estimator for quotes or opportunities.").

1. **[Create a Visualforce Page for the Salesforce Spiff Commission Estimator](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_quote_visualforce.htm&release=264.0.0&type=5)**  
    To show the Salesforce Spiff Commission Estimator in the Quote Line editor, create a Visualforce page.
2. **[Add Custom Actions for the Salesforce Spiff Commission Estimator](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_quote_custom_actions.htm&release=264.0.0&type=5)**  
    Add a picklist value, Estimate Commission, in the Custom Action object so reps can trigger the Salesforce Spiff Commission Estimator. Then, create a custom action for adding the Salesforce Spiff commission estimation button to the Spiff\_Commission\_Page Visualforce page.
3. **[Add a Custom Action Condition for the Salesforce Spiff Commission Estimator](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_quote_custom_action_condition.htm&release=264.0.0&type=5)**  
    Create a custom action condition so that only authorized users can access the Salesforce Spiff Commission Estimator for quotes. First, create a custom field on the Quote object that specifies which user profiles can use the estimator. Then, add a picklist value for the custom field to the Custom Action Condition object and create the custom action condition.
4. **[Turn Off the Quick Save Reminder in the Salesforce Spiff Commission Estimator for Quotes](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_quote_quick_save.htm&release=264.0.0&type=5)**  
    By default, the Salesforce Spiff Commission Estimator shows an alert message in the Quote Line Edtior when a sales rep clicks the Estimate Commission button. The message reminds them to click Quick Save before making a server call. You can turn off this message.