---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f543826d86fa5769382178349baea7b858ca97228e76c3a2034cb2a6e1fbbb8e
title: Integrate Loyalty Management With Google Wallet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_integrate_loyalty_with_google_wallet.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_integrate_loyalty_with_google_wallet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1d76efde32671b459fef76a02383bf7f5b2b54bec6716cd9a3232e718084f98
description: Drive customer engagement by integrating your loyalty program with Google Wallet. This integration allows loyalty program managers to issue and manage dynamic digital passes, such as loyalty cards and vouchers, directly within customers' Google Wallets.
products:
  - Loyalty Management
release: "264"
---
# Integrate Loyalty Management With Google Wallet

Drive customer engagement by integrating your loyalty program with Google Wallet. This integration allows loyalty program managers to issue and manage dynamic digital passes, such as loyalty cards and vouchers, directly within customers' Google Wallets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions that have Loyalty Management enabled.</td></tr></tbody></table>

Loyalty program members can use digital passes to access their membership profile and the linked vouchers from their mobile devices. For example, a member may be enrolled in three different loyalty programs, and can see all of them in the Google Wallet app. This ease of use encourages members to use their loyalty rewards and boosts program participation. If a member holds a loyalty membership pass in their Google Wallet, the system automatically links the newly issued vouchers to that existing pass. The system supports linking up to 50 vouchers to a single loyalty membership pass.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important Google Wallet Integration with Loyalty Management is a third-party service provider which is integrated with Salesforce Loyalty Management system and Salesforce is enabling its customers to use this at their own option and discretion. Customers will have the option to pass-on the information it opts for its own customers so that the customers experiences can be powered. Customers can invoke the Google Wallet API and the API would consume the information through Loyalty Management system which will be shown on the Google Wallet Digital Pass.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example A prospective customer navigates to a brand's website and completes the sign-up process for the loyalty program. Upon successful sign-up, the system creates a new contact record and a loyalty program member record. The website presents the new member with an option to add a digital pass to Google Wallet, which then redirects them to the Google Wallet app. Within the Google Wallet app, the member confirms the action to finalize the creation of their new digital loyalty pass. The member's digital loyalty pass containing their membership ID, tier, and point balance is now instantly available in their Google Wallet app for convenient use and display.

- **[Cross-Platform Setup](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_google_wallet_cross_platform_setup.htm&release=264.0.0&type=5)**  
    To successfully issue digital passes, you must complete specific configuration tasks across both the Google Cloud and Salesforce environments.
- **[Integration Prerequisites and Setup](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_google_wallet_integration_prereq_setup.htm&release=264.0.0&type=5)**  
    Integrate Loyalty Management with Google Wallet, allowing a loyalty program to generate digital passes and provide real-time membership updates to your members.
- **[Digital Pass Template Setup and Dynamic Pass Generation](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_google_wallet_generate_pass.htm&release=264.0.0&type=5)**  
    A loyalty program manager can design loyalty classes on the Google Pay and Wallet Console. When the program manager creates digital pass templates, they can fetch the classes created to generate the digital pass.
- **[Create a Digital Pass Template](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_create_digital_pass_teamplate.htm&release=264.0.0&type=5)**  
    Create a digital pass template to connect the static designs on Google's console and the dynamic data stored in Salesforce. This template defines the static design and layout of the pass.