---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90460182582284b4a08739ceed1674c0d6f701e8b3ccf70bfa24ccab2ddab8ac
title: Revenue Recognition Service Setup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-blng-revenuerecognition-setup.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-revenuerecognition-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0fd182140f0d230c7faa02b68574baf82d168a4f197aadb39300a4fc7e1edee
products:
  - Salesforce Billing
---

# Revenue Recognition Service Setup

Prepare the Revenue Recognition Service by configuring several revenue fields in Salesforce Billing.

Your admins may already have configured objects and fields in your org for use with the revenue recognition service. If they haven’t, read the following information.

To successfully pass a revenue recognition rule to the revenue recognition service, the rule’s revenue distribution methods and revenue recognition treatments require several picklist fields to have a value of _Other_. This value indicates that Salesforce Billing should override the default revenue recognition process and use parameters passed to the APEX service instead. When you’re configuring a revenue recognition rule for use with the service, make sure that the following fields have a value of _Other_.

## Revenue Distribution Method

Full Recognition Date

Revenue Term End Date (Needed only for daily or monthly recognition)

Revenue Term Start Date

Type

## Revenue Recognition Treatment

Revenue Schedule Creation Action

Revenue Schedule Amount

If you’re upgrading to Salesforce Billing Spring ’20 from an earlier version, add _Other_ as a picklist value to each of these fields before using the service.

