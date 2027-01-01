---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2390d26fbf2e8c5c5c20148dc3437c9b5b16aac0b246a5e181aa2125141baefb
title: Re-Register a WhatsApp Phone Number
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/uwa_re_register.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.uwa_re_register.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d7133afbc7b3c9ef5a67acc0660eb9fdc43dd575eedcb4213ec7fa914800bdd
description: If your WhatsApp display name is updated, a business account lock is lifted, or a channel is in an unexpected broken state, you can re-register your WhatsApp phone number with Meta to fix it. When you click Refresh Connection, Salesforce calls the Meta API on the already-registered number. We also ensure that the channel is aligned and correct any missing information.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Re-Register a WhatsApp Phone Number

If your WhatsApp display name is updated, a business account lock is lifted, or a channel is in an unexpected broken state, you can re-register your WhatsApp phone number with Meta to fix it. When you click Refresh Connection, Salesforce calls the Meta API on the already-registered number. We also ensure that the channel is aligned and correct any missing information.

## When to Re-Register Your Phone Number

Use this feature in the following scenarios:

- Your WhatsApp display name is approved and you need the change to take effect on the channel.
- Your WhatsApp Business account is locked and has since been unlocked by Meta.
- Your channel is in an unexpected or broken state and standard troubleshooting has not resolved it.

## Considerations for Re-Registering Your Phone Number

- Meta enforces a limit of 10 calls per phone number within any 72-hour window. If this limit is exceeded, Meta blocks further registration attempts for that number until the window resets. Avoid clicking Refresh Connection repeatedly in a short period of time.
- A verification code is not required. Unlike initial registration, re-registration does not require a new phone verification code, as long as the number is in a connected state.
- Clicking **Refresh Connection** does not interrupt or drop any conversations that are currently in progress on the channel.
- If you recently updated your WhatsApp display name and it has been approved by Meta, use Refresh Connection to apply the change to your channel. The register call is only made if the new name status is Approved and the channel is active.

## Re-Register Your Phone Number

Use the Refresh Connection button to re-register your Unified WhatsApp phone number.

1. In Setup, in the Quick Find box, enter Numbers, and then select **Your Numbers**.
2. Select the Messaging Platform Key for the number that you want to re-register.
3. Click **Refresh Connection**.
4. In the confirmation dialog, review the message and click **Refresh Connection**.
5. A success message confirms that the connection has been refreshed. The process takes a few minutes.