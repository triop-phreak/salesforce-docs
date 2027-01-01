---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9834a4265a43f01d655921353d8ff35139e070d3903df5c42d771af44009d593
title: Submit Team Recognition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_submit_team_recog.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_submit_team_recog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e661c48bf3cb43e4e397753857b0474a8862fca861062b989999f840828b449e
description: Deploy this template to provide employees with a standardized way to recognize their peers and submit team recognition requests.
products:
  - Service Cloud
release: "264"
---
# Submit Team Recognition

Deploy this template to provide employees with a standardized way to recognize their peers and submit team recognition requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee: Subject, Case Origin, Core Value Mapping, Message, Selection Mode, Individual Reports, Department Email.

## Fulfillment and Integration

This template includes preconfigured integration using the 15Five connector to sync recognition achievements. Custom workflows can be further managed within Flow Builder.