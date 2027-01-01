---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb65f7db881498ae2bc21fbb994c9df753d505f62c5a264923fe6b48fcfdba48
title: Repossession Console in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa3b5a7ee1c16d509322da48097dc2914aabf924d2e28911731ce798b775a06b
description: Use the Repossession Console Lightning console app to work vehicle Repossession records without switching apps.
products:
  - Automotive
release: "264"
---
# Repossession Console in Automotive Cloud

Use the Repossession Console Lightning console app to work vehicle Repossession records without switching apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Repossession Console is a Lightning console app that gives collections and recovery teams one place to work vehicle repossessions. From the app navigation, users move between Accounts, Assets, Repossessions, Repossession Items, Financial Accounts, and Collection Plans without switching apps. A repossession is modeled with two core records. A Repossession record represents the overall recovery for an account. A Repossession Item record represents each financed vehicle or asset being pursued within that Repossession. When a repossession is initiated from a Collection Plan or Financial Account, one Repossession record is created, along with a Repossession Item record for each selected asset. To create these records, see [Start Pre-Repossession from a Collection Plan](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_start_pre_repossession.htm&type=5&language=en_US).

A Repossession links to the Collection Plan, Financial Account, and Account. Each Repossession Item links to one vehicle or asset. Child records capture recovery activities, costs, holds, agencies, and assigned users.

## Repossession record page

The Repossession record page opens with a highlights panel, contact card, and alerts component. It has tabs for Assessments, Collections Overview, Collateral, and Past Transactions.

## Repossession Item record page

The Repossession Item record page focuses on one vehicle. It has an activity view, alerts, and tabs for Details, Related, Assessment Responses, Repossession Activity, and Asset Tracing.

For how a Repossession record flows across the three stages, see [How Repossession Management Works in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_how_it_works.htm&type=5&language=en_US). To start a Repossession, see [Start Pre-Repossession from a Collection Plan](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_start_pre_repossession.htm&type=5&language=en_US).