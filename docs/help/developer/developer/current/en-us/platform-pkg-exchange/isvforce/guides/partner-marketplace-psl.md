---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cfd6aaa0c0d545678470664eb11bbd4e7a711290528a2b04407117c7bce4b49
title: Use Permission Set Licenses to Sell Tier-Based Products
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/partner-marketplace-psl.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/partner-marketplace-psl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24d4de0290d82533e26cafd8e84bdc645db2e11a7d4999770e7cbbcb5a577fbd
products:
  - AppExchange
---

# Use Permission Set Licenses to Sell Tier-Based Products

Permission set licenses (PSL) help you monetize specific features and easily create flexible pricing tiers for your second-generation managed packages. By building access controls directly into your app, you make sure that customers only access the exact features they purchase. The Go-To-Market (GTM) app automatically delivers the correct feature-based licenses to your subscribers, which save you valuable time and safely protects your revenue.

To implement and sell feature-based product tiers, use permission set licenses (PSLs) in the GTM app.

## Step 1: Understand Packaging Prerequisites.

1.  Build your app as a new package, using Second-Generation Packaging (2GP). If you’re currently using First-Generation Packaging (1GP), migrate your package to 2GP. PSLs can’t be added to a released package.

2.  Don’t rely on upgrade paths. Package upgrades aren’t supported.

3.  Determine your licensing strategy. You can choose between foundational PSLs and optional PSLs.

4.  Test your PSL behavior in a scratch org.


## Step 2: Define Your Access Controls.

1.  Embed your access controls directly within your managed package.

2.  Create custom permissions and configure object-level CRUD access.

3.  Associate custom permissions with your PSLs to technically enforce specific pricing tiers.


## Step 3: Configure Partner Product Licenses (PPLs)

1.  Access the products from the GTM app.

2.  Connect your Dev Hub to locate and configure your PPLs, which represent the underlying PSLs within your package.


## Step 4: Map Licenses to Sellable Products

1.  Create Partner Provision Products (PPPs) to represent the specific tiers or features you want to sell.

2.  Map your technical PPLs and their associated quantities directly to these PPPs. This step bridges your technical package configuration with your commercial catalog.


## Step 5: Create and Send Private Offers

1.  When negotiating a deal, create a private offer and select the specific PPPs that match the customer's feature tier.

2.  Specify the quantities and pricing.

3.  Send the offer directly to the customer's org.


## Step 6: Use Automated Provisioning.

When the customer accepts your offer and the order reaches its start date, the GTM app automation takes over. The system delivers the correct PSLs to the subscriber’s org, eliminating manual license management and granting the customer access to the features they purchased.

