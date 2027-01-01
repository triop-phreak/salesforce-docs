---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5349744edcf0726987b1c2f69a38420d044a065eb1e5ca68193eb1c42465563
title: "Grants Management: Email the Assigned Reviewer (Sample)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_email_the_assigned_reviewer.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_email_the_assigned_reviewer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6dee1bade387bd899628a555f5a3ae434b1bd4b8fde0a3b952d9d07b6aa29ec
description: Learn what's included in the external reviewer notification flow.
products:
  - Nonprofit
release: "264"
---
# Grants Management: Email the Assigned Reviewer (Sample)

Learn what's included in the external reviewer notification flow.

Grants Management uses the Grants Management: Email the Assigned Reviewer (Sample) flow to send an email to the assigned reviewer.

 
| Flow Element | Action |
| --- | --- |
| 1\. Start | Includes criteria for when the flow should run. |
| 2\. Decision: Send Notification Email | Checks to see if the review has a User in the Assigned To field and if the display start date has a value. |
| 3\. Email Alert: Review Assignment Email Alert | Sends the email to the reviewer using the Grants Management: Reviewer Assignment Notification template. If you want to use a different template, create a new Email Alert that references your template. |

![Email the Assigned Reviewer sample flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/grants_management/images/flow_email_assigned_reviewer.png)