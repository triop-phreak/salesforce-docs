---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74e85519cb1afd55ed1835e28e2d8e94bcc685d19a259181f7cf82568f870aca
title: Set an Expiration Date for Your Survey Invitation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/concept_surveys_expiration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.concept_surveys_expiration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19f036a1078b9626b75f8a663592f84b43c0d53a04c787662c23d799a1960298
description: Add, change, or remove an expiration date for an invitation at any point during its lifecycle.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Set an Expiration Date for Your Survey Invitation

Add, change, or remove an expiration date for an invitation at any point during its lifecycle.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

You can set an expiration date for a survey invitation in any of these ways.

- When getting the survey’s invitation link from the Survey Builder.
- When downloading the survey’s QR code from the Survey Builder.
- When sending the survey’s email invitation from the Survey Builder.
- When sending the survey’s email invitation from records by using the Send Survey action.
- When getting the survey’s invitation link from contact, person account, or lead records by using the Get Survey Invitation action.
- When using the Send Survey Invitation action in Process Builder.
- On the survey invitation record.

Invitations expire at 23:59:59 UTC (Coordinated Universal Time) on the expiration date.