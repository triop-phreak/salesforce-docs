---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13fb5f195d4a63cc6495390e163ab09be412b65c8c55c823e7f5ebb723945bbc
title: General Considerations for Sales Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_considerations_general.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_considerations_general.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31c307d4236abcffd97acdc7ac7074ae46a4d3b64eb1501ecaea6fdab84b0008
description: Learn about general considerations for setting up Sales Engagement.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# General Considerations for Sales Engagement

Learn about general considerations for setting up Sales Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

## General Considerations

- Enhanced Email must be enabled.
- No support in Experience Cloud sites.
- Sales Engagement supports lead, contact, and person account records.
- Inbox and Einstein Lead Scoring are included with Sales Engagement.
- Sales Dialer is available for an extra cost as an add-on license.
- Sales Engagement can be deployed in scratch orgs, but the settings for the feature can’t be updated through the scratch org definition file. Instead, configure settings directly in the Sales Engagement app.
- Sales Engagement is supported in sandbox orgs. If you’re creating a sandbox from a production org that has Sales Engagement enabled, you must enable the product in Setup again. It’s disabled in the sandbox org by default.
- Some Sales Engagement features, such as Salesforce Inbox, require that users have Microsoft® Exchange or Gmail™ accounts.
- Turning on and using Sales Engagement in Government Cloud and Government Cloud Plus organizations can send data outside the authorization boundary. For more information, please contact your account executive.
- Sales Engagement included in Sales Unlimited Edition provides analytics reporting using the CRM Analytics platform. When using this functionality, your license doesn't allow you to:
    - Build custom analytics apps or dashboards
    - Upload, access, or connect external data using the API with the exception of datasets provided with Sales Cloud Einstein
    - Import data from Salesforce standard or custom objects that aren’t included in this feature

## User Permissions

 
| Salesforce Admin or User Task | Preferences and Permissions Required |
| --- | --- |
| Set up Sales Engagement | Customize Application, Modify All Data, Assign Permission Sets, and Manage Users |
| Use Sales Engagement | Convert Leads, Send Email, Edit Tasks, and Sales Engagement User, Sales Engagement User Included, Sales Engagement Cadence Creator, or Sales Engagement Cadence Creator Included permission set |
| Create cadences | Sales Engagement Cadence Creator or Sales Engagement Cadence Creator Included permission set |
| Manage the Activities dashboard and Lead Score dashboard | Analytics for Sales Cloud license (three permission sets included) |
| View the Analytics Sales Engagement Performance Dashboards | Sales Engagement User, Sales Engagement User Included, Sales Engagement Cadence Creator, or Sales Engagement Cadence Creator Included permission set |
| Use Dialer | Dialer Inbound, Dialer Outbound, and Dialer Minutes permission sets |
| Create email templates for cadences | Manage Public Lightning Email Templates |
| Create cadence folders | Sales Engagement Cadence Creator or Sales Engagement Cadence Creator Included permission set |
| Edit and manage private cadence folders | Sales Engagement Cadence Creator or Sales Engagement Cadence Creator Included permission set |
| View shared cadence folders | Sales Engagement User, Sales Engagement User Included, Sales Engagement Cadence Creator, or Sales Engagement Cadence Creator Included permission set, plus view access to the shared folder |
| Edit shared cadence folders | Sales Engagement User, Sales Engagement User Included, Sales Engagement Cadence Creator, or Sales Engagement Cadence Creator Included permission set, plus edit or manage access to the shared folder |
| Manage other users’ access to shared cadence folders | Sales Engagement User, Sales Engagement User Included, Sales Engagement Cadence Creator, or Sales Engagement Cadence Creator Included permission set, plus manage access to the shared folder |
| Create a quick cadence | Sales Engagement Basic permission set |