---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a2446feb309201add0cf8661a1761a4cdb5b085df245d91696bf07a0e470618
title: Test Your Quip and Salesforce Configuration with Health Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_run_health_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_run_health_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fb64369b3d8f33225445f01c7739580a4849d6971f8fd03a0f17018d2c697c4
description: Use the Quip Health Check to run automated tests on your Quip site and Salesforce org connection. When Health Check identifies a problem, get on-the-spot results and solution recommendations.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Test Your Quip and Salesforce Configuration with Health Check

Use the Quip Health Check to run automated tests on your Quip site and Salesforce org connection. When Health Check identifies a problem, get on-the-spot results and solution recommendations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

Only a Quip and Salesforce admin can run Health Check.

You can run two types of validations with the Quip Health Check: site level and user level.

- A site-level validation checks your Quip site and Salesforce org connection, and it checks for incorrect configurations, such as incomplete setup in Salesforce or expired access tokens.
- A user-level validation checks the health of a Quip user’s connection to Salesforce and whether the org is on the Salesforce org allowlist.

For both types of validations, results are sorted into two categories: those that can be resolved in Salesforce Setup and those that can be resolved in the Quip Admin Console.

1. Go to [https://admin.quip.com](https://admin.quip.com).
2. Log in using your Quip admin email and password.
3. Run a site-level Health Check to test your Quip site connection to Salesforce.
    1. From Settings, select **Salesforce**.
    2. Under Connected Salesforce Orgs, click **Test Connection Health**.
    3. Select a Salesforce org to check on the health of its connection to Quip. Click **Run Health Check**.
        
        ![Salesforce org selection in Health Check modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_health_check_login.png)
        
        You can select only the Salesforce orgs that you have access to. Select orgs marked as Logged In, or click **Log In**.
    4. View your results. Address errors in the Quip Admin Console or Salesforce Setup depending on the label. To save your results, click **Export Results**.
        
        ![Health Check results with an error](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_health_check_results.png)
4. Run a user-level Health Check to test a Quip user’s connection to Salesforce.
    1. From Settings, select **Site Members**.
    2. Find the user you want to check the connection health of. Click ![dropdown icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/action_list_item_dropdown.png) by their name, and select **Test Connection Health**.
    3. View your results and address any errors. [Troubleshoot Results](https://help.salesforce.com/s/articleView?id=xcloud.quip_health_checks.htm&release=264.0.0&type=5 "See what tests the Quip Health Check runs and the recommended fixes.")
        
        ![User-level Health Check results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_health_check_user_results.png)
5. To save the results, click **Export Results**.

- **[Quip Health Check Tests and Fixes](https://help.salesforce.com/s/articleView?id=xcloud.quip_health_checks.htm&release=264.0.0&type=5)**  
    See what tests the Quip Health Check runs and the recommended fixes.