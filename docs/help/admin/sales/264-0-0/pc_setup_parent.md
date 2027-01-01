---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bad7af51098a3b4456089a79c499212ac50bf9e8d2866c1b8752974d6b32420
title: Set Up Prospecting Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pc_setup_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pc_setup_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5149842d703a62d2c10ef3d733f860a5dd900f3a45fdc5e3434cebe8bee47b2e
description: Use the Setup menu to get the guidance you need for setting up Prospecting Center. Make sure you enable Data 360 and Sales Engagement in the same Salesforce org (not in a sandbox).
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Prospecting Center

Use the Setup menu to get the guidance you need for setting up Prospecting Center. Make sure you enable Data 360 and Sales Engagement in the same Salesforce org (not in a sandbox). 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong>, <strong>Unlimited</strong> Editions, <strong>Agentforce 1 Edition</strong>, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Prospecting Center is scheduled for retirement in all Salesforce orgs as of April, 2026. For existing customers, Prospecting Center remains available till April 2027.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_tip.png)

Tip Check out this feature in Salesforce Go! Find a guided setup experience, explore more content, discover related features, and monitor feature usage. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

Prepare to use Prospecting Center in four high-level steps.

- Select your data space. Data spaces allow you to view and work on data only in the context of your category.
- Bring in your raw Sales data. Connect your Sales data to Data 360 by using the native Salesforce CRM connector. This process includes sales activities such as sending and receiving emails, engagement data, and conversation insights. You can also bring in third-party data by using the ZoomInfo Connector.
- Unify your customer information. Map your ingested data with Data 360 standard 360 Data Model for harmonization. Use Identity Resolution rules to create a 360 view of all customer touch-points into a unified individual profile for segmentation.
- Build your marketing segments. Create audience segments on the unified individual profile, using the segment canvas drag functionality, to be viewed in the Prospecting Center app.
- Set up Prospecting Center. Enable the Prospecting Center app for sellers to view prospects within the accounts that they own or within their territories to identify their next best customer and create a plan for outreach.

- **[Considerations for Setting Up Prospecting Center](https://help.salesforce.com/s/articleView?id=sales.pc_considerations_for_setting_up.htm&release=264.0.0&type=5)**  
    If you’re a Salesforce admin, review considerations about Prospecting Center before setting up the product for your users.
- **[Configure Data 360 for Prospecting Center](https://help.salesforce.com/s/articleView?id=sales.pc_configure_data_cloud.htm&release=264.0.0&type=5)**  
    To set up Prospecting Center, enable and configure Data 360 so you can leverage the data effectively. Data 360 can be enabled in any Salesforce org.
- **[Configure Third-Party Connectors for Prospecting Center](https://help.salesforce.com/s/articleView?id=sales.pc_third_party_connectors.htm&release=264.0.0&type=5)**  
    Configure data to flow into Prospecting Center through connectors and third-party integrations. New connectors are added regularly to expand what data can be ingested into Prospecting Center, providing more value when unifying your data.
- **[Enable Data Governance Permissions for Prospecting Center Objects](https://help.salesforce.com/s/articleView?id=sales.data_governance_permissions_pc_objects.htm&release=264.0.0&type=5)**  
    To use Data 360 Data Governance features for Prospecting Center, you need to grant access to the impacted objects according to an access policy.
- **[Enable Prospecting Center](https://help.salesforce.com/s/articleView?id=sales.pc_enable_prospecting_center.htm&release=264.0.0&type=5)**  
    To score your accounts and act on the most accurate and data-driven prospects, spending less time in analyzing your customers, turn Prospecting Center and Account Scoring. After Prospecting Center is connected, your data from Data 360 is synced.
- **[Configure Prospecting Center](https://help.salesforce.com/s/articleView?id=sales.pc_configure_prospecting_center.htm&release=264.0.0&type=5)**  
    Configure Segments, set up scoring rules, and give user permissions so that users can act on the most accurate and data-driven prospects.
- **[Set Up A Sandbox for Prospecting Center](https://help.salesforce.com/s/articleView?id=sales.pc_setup_a_sandbox.htm&release=264.0.0&type=5)**  
    In a sandbox, delete the related data transforms and data lake objects (DLO) to enable Prospecting Center without errors. You can also set up your sandbox, if you’ve enabled Prospecting Center on your production Salesforce org and you want to test features.