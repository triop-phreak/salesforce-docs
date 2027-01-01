---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cce621c2f6753841184993015b5c751c2e6272740a66ab1758763c4834d00214
title: Digital Pass Template Setup and Dynamic Pass Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_google_wallet_generate_pass.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_google_wallet_generate_pass.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d4c382cc1869ca5262d92791b6bb2ba4a89c13b2fdd16b622d821fdd6368313
description: A loyalty program manager can design loyalty classes on the Google Pay and Wallet Console. When the program manager creates digital pass templates, they can fetch the classes created to generate the digital pass.
products:
  - Loyalty Management
release: "264"
---
# Digital Pass Template Setup and Dynamic Pass Generation

A loyalty program manager can design loyalty classes on the Google Pay and Wallet Console. When the program manager creates digital pass templates, they can fetch the classes created to generate the digital pass.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions that have Loyalty Management enabled.</td></tr></tbody></table>

## Configurations in Google Cloud

- Design Classes: Define and design classes on the Google Pay and Wallet Console for loyalty membership cards and gift cards. Set the pass type to Loyalty Card for loyalty member profiles and Gift Card for vouchers. For more information about creating classes, see [Create Passes Classes and Passes Objects](https://developers.google.com/wallet/retail/loyalty-cards/use-cases/create).
- Customize Pass Visuals: Use Google’s Pass Builder tool to configure loyalty parameters and customize the pass with logos, headers, point displays, QR codes, images, and background colors.

## Configurations in Loyalty Management

- Create Digital Pass Template: In Loyalty Management, create a digital pass template by using the Loyalty template for member profile and the Gift Card template for vouchers. Activate the template to generate the template parameters. You can create additional parameters based on your business needs. For more information on creating digital pass templates, see [Create a Digital Pass Template](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_create_digital_pass_teamplate.htm&release=264.0.0&type=5 "Create a digital pass template to connect the static designs on Google's console and the dynamic data stored in Salesforce. This template defines the static design and layout of the pass.").

## Runtime Execution

- Trigger Invocable Action: Activation of digital pass template, triggers the Issue Digital Pass or the Refresh Digital Pass invocable actions. When a member enrolls or the program issues a voucher, the system executes a flow that uses the template parameters and generates a URL to create a new digital pass. For more information about the invocable actions, see [Loyalty Management Custom Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/loyalty_mgt_custom_actions_parent.htm)
- Add Digital Pass to Wallet: When a customer executes the URL from a mobile app or an Experience Cloud site, the system dynamically generates the digital pass and adds to the Google Wallet app. When a loyalty program issues a voucher, the customer receives the voucher URL via email or other communication channels. Clicking the URL triggers the Issue Digital Pass invocable action, which generates a digital pass for the voucher and adds to the Google Wallet app.

If a member already holds a loyalty membership card in their Google Wallet, the system uses the source record reference IDs to automatically link any new vouchers to that card. The system supports linking up to 50 passes to a single loyalty membership card.

For more information about the data model, see the Digital Pass Template, Digital Pass, and Digital Pass Template Parameter objects in the [Loyalty Management Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/loyalty_api_overview.htm).