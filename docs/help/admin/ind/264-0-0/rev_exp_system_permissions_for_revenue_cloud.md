---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5a4507145691f90602ff51d53ac84aeea1fe82b318540af29cd172f73212a61
title: System Permissions for Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_exp_system_permissions_for_revenue_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_exp_system_permissions_for_revenue_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ddf2cb772d447221f3e05c524bc90c587df8252dd18d79394cca76e3b8ef45f
description: Use this reference when creating custom permission sets for Revenue Cloud. The tables list the required system permissions grouped by module and tagged by license. Configure only the modules covered by your org's purchased licenses.
products:
  - Revenue Cloud
release: "264"
---
# System Permissions for Revenue Cloud

Use this reference when creating custom permission sets for Revenue Cloud. The tables list the required system permissions grouped by module and tagged by license. Configure only the modules covered by your org's purchased licenses.

## Catalog — requires RCA

- Allow access to Product Discovery
- Context Service Run Time User
- Decimal Quantity Runtime Access
- Discovery Framework Platform User
- Grant users access to Industries Interaction Calculation features
- Run Decision Matrices
- Run Expression Sets
- View Product Catalog for Customer Community User (specific for Customer Community Plus license)
- View Product Catalog via API for Customer Community User (specific for Customer Community Plus license)

## Pricing — requires RCA

- Context Service Run Time User
- Grant users access to Industries Interaction Calculation features
- Provides site users with access to Decision Explainers features and APIs
- Run Decision Matrices
- Run Expression Sets
- Salesforce Pricing: Run Time User

## Configurator — requires RCA

- Product Configurator

## Transaction Management — requires RCA

- Create Orders from Quotes - To activate orders as a community user, you’ll need to assign the Activate Orders app permission to your users.
- Manage Revenue Cloud
- For community users who need access to the Amend, Renew, Cancel features, they’ll need to enable these system permissions: Amend Assets, Renew Assets, Cancel Assets

## Salesforce Contracts & Document Generation — requires RCA

- CLM Digital Experience Partner User - Grants Experience Cloud users access to manage the contract lifecycle.
- DocGen Runtime Community User - Grants Experience Cloud users access to generate documents.
- Enables customers and partners to generate documents via communities

## Omnistudio — requires RCA

- Enables consumers and partners to execute OmniScripts, DRs, Cards through a Community or off platform

## Dynamic Revenue Orchestrator — requires RCA

- Submit Transactions User

## Rating — requires RCB or RCA and RCB

- Context Service Run Time User
- Grant users access to Industries Interaction Calculation features
- Provides site users with access to Decision Explainers features and APIs
- Rate Management: Run Time User
- Run Decision Matrices
- Run Expression Sets

## Billing — requires RCB

- Allow Sale Payments
- Apply and Unapply Payments Using APIs
- Enables Customers and Partners to generate documents via communities
- Make Payments
- Manage Billing Access
- Use Payments or Access Payments

## Usage and Wallet — requires RCB

- Usage Management: Run Time User
- Usage Management: Wallet Management User