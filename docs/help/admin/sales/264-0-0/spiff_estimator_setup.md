---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fcbe2272c69a1faa92aad98619e68dfa39ed87692f5172710f7c1f38fb4882fd
title: Set Up the Salesforce Spiff Commission Estimator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_estimator_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d1eaae36a369a4a2a86397f5d603c0d3bba9f1d8bc259ba663b1303a5f8943f
description: To get started with the Salesforce Spiff Commission Estimator for quotes or opportunities, install the managed package and assign permissions. Additional setup steps are required depending on whether you're configuring the estimator for quotes or opportunities.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Set Up the Salesforce Spiff Commission Estimator

To get started with the Salesforce Spiff Commission Estimator for quotes or opportunities, install the managed package and assign permissions. Additional setup steps are required depending on whether you're configuring the estimator for quotes or opportunities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

1. **[Install Salesforce Spiff Commission Estimator](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_install.htm&release=264.0.0&type=5)**  
    To install the Salesforce Spiff Commission Estimator managed package, configure prerequisites and install the package from an installation link.
2. **[Give Users Access to Salesforce Spiff Commission Estimator](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_permission.htm&release=264.0.0&type=5)**  
    Assign the appropriate permission set license and permission sets to admins and reps who use the Salesforce Spiff Commission Estimator managed package.
3. **[Add the Commission Estimator Component to Record Details Pages](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_component_page.htm&release=264.0.0&type=5)**  
    Add a component to record details pages for showing the Salesforce Spiff Commission Estimator. For quotes, add the component to the Salesforce CPQ Quote details page. For opportunities, add the component to the Opportunity details page.
4. **[Set Up API Access for the Salesforce Spiff Commission Estimator](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_api_access.htm&release=264.0.0&type=5)**  
    To let the Salesforce Spiff Commission Estimator managed package work with data in Salesforce, generate Client ID and Client Secret security credentials in Spiff. Then, enter those credentials in Salesforce.
5. **[Configure Field Sets for the Salesforce Spiff Commission Estimator](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_field_sets.htm&release=264.0.0&type=5)**  
    The Quote, Quote Line, Opportunity, and Opportunity Product objects in Salesforce Spiff include several Salesforce fields as well as custom fields. To avoid errors later on, add all custom fields that are used in Spiff to field sets. Then, configure the field sets as source field sets for the Salesforce Spiff Commission Estimator.
6. **[Specify Security Settings for the Salesforce Spiff Commission Estimator Objects and Fields](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_security.htm&release=264.0.0&type=5)**  
    To set field-level and object-level security on the Quote, Quote Line, Opportunity, and Opportunity Product objects for users who make commission callouts to Salesforce Spiff, create another permission set.
7. **[Set Up a Custom Labels View for the Salesforce Spiff Commission Estimator](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_labels.htm&release=264.0.0&type=5)**  
    Create a group and custom labels view for users who can see Salesforce Spiff configuration custom labels, including error messages.
8. **[Filter Opportunities in the Salesforce Spiff Commission Estimator for Quotes](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_opportunity_status.htm&release=264.0.0&type=5)**  
    By default, the Salesforce Spiff Commission Estimator returns all opportunities except Closed Won Closed Lost opportunities. Customize the estimator to filter opportunities by other status values.
9. **[Limit Admin Access to Commission Response and Commission Data Custom Fields](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_admin_fields.htm&release=264.0.0&type=5)**  
    Hide the custom fields of the Commission Response and Spiff Commission Data objects from admins who don’t have Salesforce Spiff Commission Admin permission set.
10. **[Configure Child Object Mappings for the Salesforce Spiff Commission Estimator](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_child_object.htm&release=264.0.0&type=5)**  
    Update custom settings to add child object mappings.
11. **[Create a Payout Rule for the Salesforce Spiff Commission Estimator](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_payout_rule.htm&release=264.0.0&type=5)**  
    In some cases, you can reuse the same payout rules in Salesforce Spiff Commission Estimator as you already use for regular commission payouts in Spiff. In other cases, create a separate payout rule specifically for estimations. For example, maybe you don't want to include a What-If? rule on rep commission statements or you configure the estimator for a different object than the regular commission payout rule uses.
12. **[Create a Payout Rule for the Quota Attainment Graph](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_graph_rule.htm&release=264.0.0&type=5)**  
    The Commission Estimator window in the Salesforce Spiff Commission Estimator provides a bar graph that shows how much an estimated deal affects quota attainment. In Designer, create a quota payout rule for use with the quota attainment graph. The payout rule has several requirements.
13. **[Field Requirements for the Quota Attainment Graph](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_graph_fields.htm&release=264.0.0&type=5)**  
    To show data in the quota attainment bar graph with the Salesforce Spiff Commission Estimator, set up required fields, even if the fields don't have any values.
14. **[Next Steps for Setting Up the Salesforce Spiff Commission Estimator](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_setup_next.htm&release=264.0.0&type=5)**  
    Complete additional setups depending on whether you plan to use the Salesforce Spiff Commission Estimator with quotes, opportunities, or both.