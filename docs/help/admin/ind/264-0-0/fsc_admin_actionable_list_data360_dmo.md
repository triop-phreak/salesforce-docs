---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3759272764d4e7b459424e7f6d58b24d88f5b0ad0e20286616ad018f2c5fff81
title: Actionable List with Data 360 Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_actionable_list_data360_dmo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_actionable_list_data360_dmo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7db3ad9eebdb5b1b4bee9683606af47c31ea8a7ee4ff0fb08ac6c2bae2e36d7
description: Build actionable lists from external financial data modeled in Data 360, such as brokerage balances and portfolio metrics. Advisors filter on that data directly, and it drives list membership without being written to CRM records.
products:
  - Financial Services
release: "264"
---
# Actionable List with Data 360 Data Model Objects

Build actionable lists from external financial data modeled in Data 360, such as brokerage balances and portfolio metrics. Advisors filter on that data directly, and it drives list membership without being written to CRM records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Data 360 licenses</td></tr></tbody></table>

## Use Case: Target Clients with High Uninvested Cash

An advisor wants a list of active clients who hold a large uninvested cash balance, so they can propose investment opportunities. To make the data available, an admin combines the CRM Account object with external brokerage positions and investment activity into a single DMO with a batch data transform. The transform joins the sources on the client's external ID and calculates metrics such as CashPercentage and DaysSinceLastInvestment, and then writes the results to a DMO, such as ClientInvestmentOpportunity, that joins to CRM on the Salesforce Account ID.

An Actionable List Definition exposes the DMO with Account as the Source Object and the display fields that the advisor needs, such as cash balance, portfolio value, and cash percentage. The advisor builds a list from the definition and filters to clients whose status is active, whose cash balance is at least US$300K, whose cash percentage is at least 20%, and whose last investment is within 6 months. The list builder shows the DMO's columns for review, and the advisor refreshes it to keep the data current. These DMO values are for filtering and review only. Salesforce never writes them to the Account record, and it stores only the CRM reference as an actionable list member.

To learn how to set up and use Actionable List with Data 360 data model objects in your org, see [Create Actionable Lists with Data 360 Data Model Objects](https://help.salesforce.com/s/articleView?id=ind.actionable_list_data360.htm&type=5&language=en_US).