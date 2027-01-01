---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01eae5b1df9bcae3dd0d4f4d0e5a7bcf2859c06f2c6355a5d5e64538fab0bacd
title: Considerations for Using Quip in Flow Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/anywhere_considerations_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.anywhere_considerations_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fec4c7000b8eb53074a9ceb6deabf7cb109420503537171aff7c21a2d6f00b06
description: Review some important information about requirements and limitations to get the most out of Quip actions in Process Builder and Flow Builder.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Considerations for Using Quip in Flow Builder

Review some important information about requirements and limitations to get the most out of Quip actions in Process Builder and Flow Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong>, <strong>Developer</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Availability

To use Quip actions, enable Quip for your Salesforce org.

Admins are the only users able to use Quip actions in Flow Builder and Process Builder.

## End-User Limitations

If a flow or process is triggered by a user that hasn't connected to Quip, the flow or process doesn’t run because the user doesn’t have a valid access token.

## Flow Type Limitations

For now, Quip actions don’t work with scheduled flows.