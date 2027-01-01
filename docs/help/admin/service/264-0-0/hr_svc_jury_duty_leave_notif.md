---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c43ff2bf2df483a91059f1647714213c7b948cd0487054b9103d8882834a6757
title: Jury Duty Leave Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_jury_duty_leave_notif.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_jury_duty_leave_notif.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5604b65f241f660a13893606070124aa9c67745a02eb791b6ac77b7ba35e197
description: Deploy this template to give employees a structured method to log jury duty leave alerts and hand off necessary compliance details.
products:
  - Service Cloud
release: "264"
---
# Jury Duty Leave Notification

Deploy this template to give employees a structured method to log jury duty leave alerts and hand off necessary compliance details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee: Legal Disclaimer, Summons Documentation, Backup or Coverage Plan, Start Date, Estimated End Date, Court Information, Subject, Case Origin.

## Fulfillment and Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Manager approval routing is expected. Use Flow Builder to define custom routing logic and fulfillment workflows.