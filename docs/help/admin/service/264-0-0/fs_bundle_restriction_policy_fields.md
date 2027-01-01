---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fb4068e24193c62651ab45a63f5dcb812d714b2dd26562c9d0aa96dd327d5df
title: Appointment Bundle Restriction Policy Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_bundle_restriction_policy_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_bundle_restriction_policy_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41db57715589c7a8d7ef2441f07b093b6377d4f1e3838c5223690b0bf2a392ce
description: Appointment Bundle Restriction Policies have the following fields.
products:
  - Field Service
release: "264"
---
# Appointment Bundle Restriction Policy Fields

Appointment Bundle Restriction Policies have the following fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

 
| Field Name | Description |
| --- | --- |
| Allow Empty | Allows a bundle member service appointment with an empty Restriction Field Name to be bundled. |
| Bundle Policy | ID of the parent bundle policy. |
| Name | The name of the appointment bundle restriction policy. |
| Restrict by Date Only | Indicates if you want the bundle to be restricted according to the calendar date only, ignoring the time of day. |
| Restrict in Automatic Mode | Indicates if you want to apply this restriction when using the automatic mode. |
| Restrict in Manual Mode | Indicates if you want to apply this restriction when using the manual mode. |
| Restriction Field Name | Name of the field in the service appointment used for applying the restriction. Possible values: All default and custom Service Appointment fields. |

#### See Also

- [Create an Appointment Bundle Restriction Policy](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_restriction_policy.htm&release=264.0.0&type=5 "Use an appointment bundle restriction policy to define restriction fields so that only service appointments with the same field values can be bundled together. Use the default policy, or create multiple restriction policies. For automatic bundling, you must have at least one restriction policy.")