---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a694245eaac91dfd210f7393ce239fde77024cfde9a1305407ca8946eddce96a
title: Manual Visit Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_manual_visit_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_manual_visit_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c42a5253299a045891eef4c1f221873c760eb63740eb94608d4f944157aeabec
description: A visit can be customer-related or non-customer-related.
products:
  - Consumer Goods
release: "264"
---
# Manual Visit Creation

A visit can be customer-related or non-customer-related.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

1. From the App Launcher, find and open Visits, and then click New.
2. Select Location from the Place list and then select the account for which you’re creating the visit.
3. Select the account to which the store belongs.
4. From the App Launcher, find and open Calendar. From the Other Calendars list, select the field rep’s calendar to check for availability before assigning a visit.
5. Select the Planned Start Time and Planned End Time. The actual time can vary based on the real-time activity of the field rep.
    
    Note: This field is mandatory to view the visits as events in Salesforce Calendar. Updating the visit start and end time also updates the event in the Salesforce Calendar but updating the Salesforce Calendar doesn't update the visit start and end time.
6. Select a Visit Specification.
7. Provide special instructions to the field rep, such as instructions to speak to the store manager or to rearrange products.
8. Select User from the Visitor list. Then select the field rep who you want to assign for this visit.
9. Save your changes.