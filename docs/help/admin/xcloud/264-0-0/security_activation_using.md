---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0632153b53c57e512dc6e1b94b80e84b661c2c5e96ca8faa0891cef91886b753
title: Use Activations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_activation_using.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_activation_using.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfcfb83fdf2c47e67c0486184a96d8b030565e15390824cc199332b1c106237b
description: View your users’ activations and revoke activation status to prevent security breaches.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Use Activations

View your users’ activations and revoke activation status to prevent security breaches.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

To see login IP and browser information about devices from which users have verified their identity, from Setup, enter Activations in the Quick Find box, then select **Activations**.

You can revoke activation status by selecting one or more entries in the Activated Client Browser list, clicking **Remove**, and confirming the action. Users can view and revoke only their own activated browsers. A user who logs in from a deactivated browser is prompted to verify identity, unless the login IP address is within a trusted IP range.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note When a user deselects the **Don’t ask again** option that appears on the identity verification page, the browser isn’t activated. Advise your users to deselect this option whenever they log in from a public or shared device.

#### See Also

- [Activations](https://help.salesforce.com/s/articleView?id=xcloud.security_activation_about.htm&release=264.0.0&type=5 "Activation tracks information about devices from which users have verified their identity. Salesforce prompts users to verify their identity when they access Salesforce from an unrecognized browser or application. Identity verification adds an extra layer of security on top of username and password authentication. The Activations page lists the login IP addresses and client browsers used.")