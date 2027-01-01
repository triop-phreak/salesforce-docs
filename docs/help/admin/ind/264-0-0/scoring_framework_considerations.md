---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c90545ce4ae64f1cd1424b874f08c9965ae61542b4263be3a5a9ed1ce5aa81c6
title: Considerations for Setting Up a CRM Analytics Template Configuration in Scoring Framework
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/scoring_framework_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.scoring_framework_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da030f131bb3de4c7f5ebce3d6c7ee6986ec4cac1ad0bb40a20bfcde4f86bde4
description: Before setting up a CRM Analytics template configuration in Scoring Framework, review these considerations.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Considerations for Setting Up a CRM Analytics Template Configuration in Scoring Framework

Before setting up a CRM Analytics template configuration in Scoring Framework, review these considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

## Minimum Data Requirements

To activate a CRM Analytics template configuration, your dataset must have enough records.

 
| Type of Dataset | Minimum Number of Records |
| --- | --- |
| Training Records | 400 |
| Example Records for a Yes Outcome | 100 |
| Example Records for a No Outcome | 100 |

## Number of Input Features in a Template Configuration

A minimum of 10 input features and a maximum of 49 input features are required for a template configuration.

## Supported Writeback Objects

Scoring Framework supports all the custom objects and these standard objects for storing predictions.

- Custom objects
- Salesforce objects:
    - Account
    - AccountContactRelationship
    - AccountForecast
    - AccountProductForecast
    - AccountProductPeriodForecast
    - AccountForecastPeriodMetrics
    - AccountTeamMember
    - Activities
    - AdvAccountForecastFact
    - AdvAccountForecastSetPartner
    - Asset
    - Campaign
    - CampaignMember
    - Cases
    - ContactPointAddress
    - ContactPointEmail
    - ContactPointPhone
    - Contacts
    - CurrencyType
    - Event
    - Leads
    - ObjectTerritory2Association
    - Opportunity
    - OpportunityLineItem
    - OpportunityLineItemSchedule
    - OpportunityTeamMember
    - Order
    - OrderItem
    - Product2
    - ProgramRebateTypPayoutSrc
    - RebateMemberProductAggregate
    - RebateProgramMemberPayout
    - RebateProgramPayoutPeriod
    - Task
    - TransactionJournal
- Salesforce Industries objects:
    - AccountServicePreference (Health Cloud)
    - Claim (Automotive Cloud, Financial Services Cloud, and Manufacturing Cloud)
    - ClaimItem (Automotive Cloud, Financial Services Cloud, and Manufacturing Cloud)
    - QuoteLineItem (Commerce Cloud)
    - SalesAgreement (Manufacturing Cloud)
    - Visit (Consumer Goods Cloud)

## Synchronization with CRM Analytics

If there are any changes to the recipes or the Einstein Discovery model installed by the app that’s created based on a template configuration, these changes aren’t updated in the template configuration’s details on Scoring Framework.

## Writeback Field Access

A Salesforce admin must have access to the custom field selected for storing the predictions.