---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdc942329005d45eac91b16337345d86b2c50f04bd7fbba619f1ed37d16fd8b3
title: Set Up Offer Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/offers_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.offers_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6b4378074b7ae9264fd1af1665f8ed4ef16c7e69c8689b4b429335f4a9294ba
description: Assign permissions to allow marketing managers to design and activate offers. Create Offer and Offer Treatment record types to customize user journeys for different offer types and channel-specific treatments. Customize automated workflows for cross-team collaboration. Set up Data Cloud to define target audiences.
products:
  - Marketing
release: "264"
---
# Set Up Offer Management

Assign permissions to allow marketing managers to design and activate offers. Create Offer and Offer Treatment record types to customize user journeys for different offer types and channel-specific treatments. Customize automated workflows for cross-team collaboration. Set up Data Cloud to define target audiences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

1. **[Role-Based Permissions for Offer Management](https://help.salesforce.com/s/articleView?id=mktg.offers_role_based_permission_sets.htm&release=264.0.0&type=5)**  
    Salesforce admins manage access to Offer Management features by assigning permissions based on a user's specific responsibilities. Within the Offer Management ecosystem, admins must provide themselves, marketing managers, creative designers, system integrators, and Experience Cloud site users with the necessary permissions to design, approve, and distribute offers. Depending on the user’s role, determine which permission sets are assigned to users.
2. **[Create Picklist Values for Offer Status](https://help.salesforce.com/s/articleView?id=mktg.offers_picklist_values.htm&release=264.0.0&type=5)**  
    Real-Time Offer Management provides default status picklist values that define the common stages in an offer lifecycle. If necessary, create additional picklist values that define offer status and represent stages in approval workflows.
3. **[Create Offer Record Types](https://help.salesforce.com/s/articleView?id=mktg.offers_record_types.htm&release=264.0.0&type=5)**  
    To simplify creation, to support decisioning when recommending offers, and to improve reporting, create record types for offer categories before marketing managers create offers. Each record type provides the page layouts, fields, and picklist values for that category. For example, if your company provides offers for credit cards and loans, create a record type for each offer category.
4. **[Create Engagement Channel Types](https://help.salesforce.com/s/articleView?id=mktg.offers_create_communication_channel_types.htm&release=264.0.0&type=5)**  
    Engagement channel types define the supported output formats for each channel. To ensure offer treatments use the correct output format, create engagement channel types before marketing managers create treatments.
5. **[Data 360 for Offer Management](https://help.salesforce.com/s/articleView?id=mktg.offers_setup_data.htm&release=264.0.0&type=5)**  
    Marketing teams use customer segments from Data 360 to define target audiences for offers. Sync offer details such as validity period, coupon code, and eligible products in Data 360. Users who work with Salesforce Personalization use offer, offer treatment, and profile data from Data 360 to create rules that recommend offers to customers.
6. **[Advanced Approvals for Offers](https://help.salesforce.com/s/articleView?id=mktg.offers_setup_approval.htm&release=264.0.0&type=5)**  
    After finalizing an offer and its treatment, the marketing team initiates a review and approval cycle that typically spans multiple departments. This includes teams such as marketing, finance, content, compliance, and legal to ensure regulatory adherence and quality. The review process can also include collaboration with external agencies. To accelerate approval process setup, Offer Management provides a set of preconfigured flow templates. Admins can clone these templates and customize the flow logic to mirror the company’s offer approval stages. To trigger the approval process, the admin can configure a simple automation.
7. **[Offer Personalization Setup](https://help.salesforce.com/s/articleView?id=mktg.offers_personalization_overview.htm&release=264.0.0&type=5)**  
    Use Salesforce Personalization to identify and deliver the most relevant offers to customers based on their unique profiles and real-time activity.
8. **[Offer Communication Setup](https://help.salesforce.com/s/articleView?id=mktg.offers_setup_communication.htm&release=264.0.0&type=5)**  
    The marketing team can automate the process of sending offer communications by using either Marketing Cloud Next or Marketing Cloud Engagement. With Marketing Cloud Next, send offer messages across email, SMS, push notification, and WhatsApp channels. Complete the setup that's required to send offer communications.
9. **[Offers on Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=mktg.offers_experience_cloud.htm&release=264.0.0&type=5)**  
    Run offers on Experience Cloud sites for your logged-in customers and partners, or give site users the same guided experience that marketing managers use to create and manage offers.