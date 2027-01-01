---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b74a0d56a57ec8524b18b2c3df2f3de2c7d8d49de25b500262003547059431fc
title: Editions and Permissions for Distributor Purchase Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/dpom_editions_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4253ddb67162c52ffc9541601753aff0f7a281b786116c86d15f287029d8d1e0
description: Review the supported editions and the permission sets that you need to set up and use Distributor Purchase Order Management.
products:
  - Manufacturing
  - Automotive
release: "264"
---
# Editions and Permissions for Distributor Purchase Order Management

Review the supported editions and the permission sets that you need to set up and use Distributor Purchase Order Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Manufacturing Cloud and Automotive Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and the permission sets that you need to set up and use Distributor Purchase Order Management.">required add-ons</a>.</td></tr></tbody></table>

## Required Permissions

To work with purchase orders and goods received notes, users need permission sets that match their role. Separating these permission sets lets you enforce a secure workflow in which the person who orders goods isn't the person who verifies their arrival. Internal users and external distributor users in an Experience Cloud site use different permission sets.

  
| Permission Set | Access It Provides | Assign To |
| --- | --- | --- |
| Purchase Order Management | Create, read, update, and delete (CRUD) access to Purchase Orders and Purchase Order Items. Read-only access to Goods Received Note objects. | Internal users who create and manage purchase orders, such as purchasing agents |
| Goods Received Note Management | CRUD access to Goods Received Notes and Goods Received Note Items. Read-only access to Purchase Order objects. | Internal users who record and verify received goods, such as warehouse managers |
| Purchase Order Management for Experience Cloud | CRUD access to Purchase Orders and Purchase Order Items. Read-only access to Goods Received Note objects. | External distributor users in an Experience Cloud site who create purchase orders |
| Goods Received Note Management for Experience Cloud | CRUD access to Goods Received Notes and Goods Received Note Items. Read-only access to Purchase Order objects. | External distributor users in an Experience Cloud site who record received goods |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-distributor_po_management-264-0-0-production-enus/0f39f907-44d1-47a0-b99d-9940e2f2f9b9/images/icon_note.png)

Note Users who create batched or serialized goods received note items also need permissions for the Production Batch and Serialized Product standard objects.

## Permissions for Setup Tasks

Admins need these permissions to set up Distributor Purchase Order Management.

 
| To Do This | You Need |
| --- | --- |
| Turn on Purchase Order Management | System Administrator profile AND Manufacturing Foundation User permission set (Manufacturing Cloud) or Automotive Foundation User permission set (Automotive Cloud) |
| Configure the Experience Cloud site | Create and Set Up Experiences |
| Set up account-account relationships | Manage Profiles and Permission Sets AND Account Relationship Data Sharing Rule |
| Set up Stage Management | Stage Management User |
| Set up purchase order sequencing | Sequence Management AND the SequenceServiceAdmin license |