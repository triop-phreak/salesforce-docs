---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb211a713a26362d008a11822be0c7bd1ef5ab9701cf0889592a4563d2d1d958
title: New and Changed Objects for Channel Revenue Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_new_objects_for_chrm.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_new_objects_for_chrm.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f347b5967afda92ff58074ed1309390e83ba18d089dd7051e986c04747f1498
description: Do more with the new Channel Revenue Management objects.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New and Changed Objects for Channel Revenue Management

Do more with the new Channel Revenue Management objects.

## New Objects

Specify the stock rotation activity defined by the business, including the affected inventory items and partner information for each member in the Stock Rotation Program

Use the new StockRotationExecution object.

Specify the affected partner inventory associated with a stock rotation rebate execution defined by the business

Use the new StockRotationExecutionItem object.

## Changed Objects

Get the stock rotation program rebate type used to determine the start and end dates of the stock rotation program associated with the partner’s unsold inventory

Use the new StockRotProgramRebateType field on the existing PartnerUnsoldInventory object.

Get the start date of the next eligible stock rotation program

Use the new StockRotationStartDate field on the existing PartnerUnsoldInventory objects.

Get the end date of the next eligible stock rotation program

Use the new StockRotationEndDate field on the existing PartnerUnsoldInventory objects.