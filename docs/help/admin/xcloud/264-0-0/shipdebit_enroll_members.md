---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8cad6b0224e93e79b8daea8417038e1f9fd0c7e568a8876b2bb552474154a90
title: Enroll Distributors and Ship-To Partners in a Ship and Debit Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_enroll_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_enroll_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4ee1f3f6ed2095d68ba4ac875ed1fb7eb469dcf4414059e06494957b8554783
description: Enroll in a ship and debit program, distributors, partners, and dealers who receive ship and debit incentives, and customers and ship-to partners to whom distributors sell products. To validate the claims submitted by subsidiaries of distributors or ship-to partners, define the types of relationships between the related parties and create relationships between their accounts.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Enroll Distributors and Ship-To Partners in a Ship and Debit Program

Enroll in a ship and debit program, distributors, partners, and dealers who receive ship and debit incentives, and customers and ship-to partners to whom distributors sell products. To validate the claims submitted by subsidiaries of distributors or ship-to partners, define the types of relationships between the related parties and create relationships between their accounts.

- **[Add Ship and Debit Program Members](https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_program_member.htm&release=264.0.0&type=5)**  
    Rebate program managers can enroll partners and customers to ship and debit programs by creating Rebate Program Member records. Add partners, distributors, or dealers who get the ship and debit rebates to a ship and debit program as accounts. Specify ship-to partners and customers to whom distributors must sell products to get the ship and debit incentives as ship-to accounts.
- **[Create Party Role Relationships for Rebate Program Members](https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_partyrolerelationship.htm&release=264.0.0&type=5)**  
    Define the relationship of two accounts or two contacts that are related to each other by using Party Role Relationship records. Some relationships can be reciprocal, such as the parent-child relationship between a distributor and their regional subsidiary. Some relationships can be linear, such as the relationship between two regional dealers that are subsidiaries of the same ship-to account.
- **[Create Account Account Relationships for Rebate Program Members](https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_accountaccountrelationship.htm&release=264.0.0&type=5)**  
    Define a relationship between two business accounts by creating Account Account Relationship records. You can relate parent and child accounts or peer accounts. For example, a distributor and its regional subsidiary can be related with each other in a parent-child relationship. Create account account relationships between a distributor or a ship-to partner and their child accounts to validate the ship and debit claims submitted by a child account.