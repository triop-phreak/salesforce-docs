---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f39fb24f61a74ed7e7bfebf78f872c60cb18fba4e98028396035f01cf1d7f5e
title: Create Pre-Repossession Records for Delinquent Vehicle Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_auto_create_pre_repossession_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_create_pre_repossession_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2aa280b354cc5519e18512d826af8990a4f0433531724db64da068ea45ac5df3
description: Move a delinquent account into pre-repossession without leaving the Collection record. When an account is delinquent, an alert surfaces on the record with a recommended next step.
products:
  - Cross Cloud
release: "264"
---
# Create Pre-Repossession Records for Delinquent Vehicle Accounts

Move a delinquent account into pre-repossession without leaving the Collection record. When an account is delinquent, an alert surfaces on the record with a recommended next step.

When an account is delinquent, an alert surfaces on the record with a recommended next step — for example, that the account is a set number of days past due and to begin the pre-repossession assessment. From the Action Launcher, a collections agent starts the pre-repossession process, selects the financed vehicles to pursue, and submits, creating a Repossession record.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Automotive Cloud and the Collections and Recovery capability.

**Who:** Assign the Industries Repossession Management permission set to initiate pre-repossession from the Repossession Console. The Automotive Foundation User and Vehicle and Asset Finance Foundation permission sets are prerequisites.

**How:** On the Collection record, review the Collection Plan milestones and any pre-repossession recommendation alert on the record. In the Action Launcher, select Start Pre-Repossession Process, choose the vehicles to repossess, and submit to create the Repossession record.