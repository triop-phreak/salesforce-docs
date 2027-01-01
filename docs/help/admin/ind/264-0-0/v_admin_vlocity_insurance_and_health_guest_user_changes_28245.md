---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cc2f8e07fe6d6e3acc36dccf21053e824309cd27dd8c380fdc5f9073ad0cff6
title: Vlocity Insurance and Health Guest User Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_vlocity_insurance_and_health_guest_user_changes_28245.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_vlocity_insurance_and_health_guest_user_changes_28245.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 302761836e010ef1193b5b1078b69cf7f8095e705eedfff85bbfae16b9a7f7b7
description: A subset of the Vlocity Insurance services has been enhanced to work with guest users following Salesforce best practices.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Vlocity Insurance and Health Guest User Changes

A subset of the Vlocity Insurance services has been enhanced to work with guest users following Salesforce best practices.

For authenticated users, there are no changes or impacts. They can still use record IDs as the input, and the services work as before the update.

For a guest user, the services only work if the main IDs (Quote ID, Account ID, etc.) are encrypted. If it’s not an encrypted ID, then the service returns an error. Also, in some classes, not all methods have been updated for the guest user. If these methods are called, an error message is returned (“Method <Name> is not supported for Guest User.”).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

Only the Vlocity Insurance services mentioned below have been upgraded. Do not allow unsupported services for the guest user. To do this, complete these tasks:

- Grant the guest user access to the supported Apex classes. Include the supported Apex classes in the profile or permission sets associated with the guest user.
- Enable the Remote Action access control.

![GuestUser Profile with the vlocity\_ins.InsCensusService apex class enabled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/guest_user_ins_apis_access.png)

## Insurance Services with Guest User Support

As of Summer '20, the following Insurance services support guest users.

- InsQuoteService: createUpdateQuote
- InsQuoteService: cloneQuote