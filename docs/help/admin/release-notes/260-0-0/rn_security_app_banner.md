---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f5732cb68fba6fc7548b305d9291949c7b527c63a982380c408d171a0672c4b
title: Lock OAuth Security Controls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_security_app_banner.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_app_banner.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 865f9b45ff4d8ab1ef103485740c4e7a1635bfd5eae0d76e9f5e007fe0ac1b7a
description: To secure your external client apps and connected apps, you can now lock specific OAuth security controls to prevent further edits. These security controls include the settings to require PKCE (Proof Key for Code Exchange) and to enable refresh token rotation. If these controls are enabled, you now see a banner that prompts you to review and lock them.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Lock OAuth Security Controls

To secure your external client apps and connected apps, you can now lock specific OAuth security controls to prevent further edits. These security controls include the settings to require PKCE (Proof Key for Code Exchange) and to enable refresh token rotation. If these controls are enabled, you now see a banner that prompts you to review and lock them.

**Where:** This change is available in Lightning Experience and Salesforce Classic in all editions.

**When:** This change became available in April 2026. In late April 2026, we updated the UI labels to clarify the requirements for Partner Applications.

**Who:** For Partner Applications, you must lock these required controls to prevent further edits. If your app isn’t a Partner Application, these controls are recommended, but you aren't required to lock them.

**How:** The banner appears in your external client app and connected app settings if you have certain controls enabled. Click **Review Controls** and select the controls that you want to lock. After you lock a control, only Salesforce Customer Support can change it. Here's how the banner looks on the settings page for an external client app.

![Security control banner in external client app settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/security/security_partner_banner.png)

#### See Also

- [_ISVForce Guide_: Secure Your Connected Apps and External Client Apps](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/secure_code_ac_eca.htm)