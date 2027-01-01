---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80b2046d46188134dc08a2162c32c14626cc8965a28a9439c770d02409b60f46
title: Edit or Delete a Token Exchange Handler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/remoteaccess_token_exchange_edit_remove.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_token_exchange_edit_remove.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e900613f83e2106e7eea2d54d1d2a3157365613f834eef4504d5843a9ab6def0
description: If necessary, edit a token exchange handler's settings or delete it entirely.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Edit or Delete a Token Exchange Handler

If necessary, edit a token exchange handler's settings or delete it entirely.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Edit a Handler's Settings

1. From Setup, in the Quick Find box, enter Token, and then select **Token Exchange Handlers**.
2. Next to the handler you want to edit, click ![Dropdown arrow for token exchange handler](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/connectedappdropdown.png), and then select **View Details**.
3. Click **Edit**. Update its settings as desired and save your changes.
4. To edit a handler's enabled apps, see [Enable Apps for a Token Exchange Handler](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_token_exchange_enable.htm&type=5&language=en_US).

## Enable or Disable a Handler

To use a handler, it must be enabled. When you disable a handler, any integrations that use it stop working, but its settings and app enablements are preserved.

1. From Setup, in the Quick Find box, enter Token, and then select **Token Exchange Handlers**.
2. Find the handler, click ![Dropdown arrow for token exchange handler](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/connectedappdropdown.png), and then select **Enable** or **Disable**.
    
    You can also enable or disable a handler from its details page.

## Delete a Handler

Deleting a handler removes all of its settings and disables all apps. Any integrations that use the handler stop working.

1. From Setup, in the Quick Find box, enter Token, and then select **Token Exchange Handlers**.
2. Find the handler, click ![Dropdown arrow for token exchange handler](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/connectedappdropdown.png), and then select **View Details**.
3. Next to Edit, click ![Dropdown arrow for token exchange handler](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/connectedappdropdown.png), and then select **Delete**. Confirm that you want to delete the handler.