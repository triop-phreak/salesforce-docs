---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c626b30735e0781e74e0e98302e96e5d8202cdf20726e7447e154a473b022813
title: Enable Listen In for Supervisors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_listen_in_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_listen_in_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e83263354cd88579e47bf8a32dd9ae1ad91fbd99dea9defbcbfed88ebdfb653
description: Enable supervisors to listen in to any ongoing call from Command Center for Service.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Enable Listen In for Supervisors

Enable supervisors to listen in to any ongoing call from Command Center for Service.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

1. To let Amazon Connect users listen in to a voice call, assign the ManagerListenIn permission in Amazon Connect.
2. From Amazon Connect, go to [Manage users](https://docs.aws.amazon.com/connect/latest/adminguide/manage-users.html), and then [Security profiles](https://docs.aws.amazon.com/connect/latest/adminguide/connect-security-profiles.html).
3. Reuse an [existing security profile](https://docs.aws.amazon.com/connect/latest/adminguide/update-security-profiles.html) to add Listen In capabilities or [create another one](https://docs.aws.amazon.com/connect/latest/adminguide/create-security-profile.html).
4. Enable the ManagerListenIn user permission.
5. Turn on **Enable Multi-Party Calls and Enhanced Monitoring**. Otherwise Salesforce Voice users are redirected to Amazon Connect to listen to the voice call.
6. Assign the security profile to users with the Salesforce Voice Contact Center Supervisor permission set assigned to them.