---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da7711c7d6561848a22933d3d9ee3eeb10eab298965fac746217cdd62883acf6
title: Finish Preparing for Step-Up Authentication Enforcement on Report Exports (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_extension_step_up_exports.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_extension_step_up_exports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6bbf97ed29f53c2b3bab28ed3b5de3f25aa93218c0bcde791a16aa0505fd6dc
description: To help protect your org's data from unauthorized exfiltration, Salesforce requires users to complete a step-up authentication challenge when they export reports. This release update applies only to orgs that received an extension for step-up authentication enforcement. Make sure that your users have a verification method and that they know what to expect when step-up authentication is enforced. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.
products:
  - Cross Cloud
release: "264"
---
# Finish Preparing for Step-Up Authentication Enforcement on Report Exports (Release Update)

To help protect your org's data from unauthorized exfiltration, Salesforce requires users to complete a step-up authentication challenge when they export reports. This release update applies only to orgs that received an extension for step-up authentication enforcement. Make sure that your users have a verification method and that they know what to expect when step-up authentication is enforced. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions.

**When:** This release update is available in November 2026 in orgs received an extension for step-up authentication enforcement.

The enforcement date for this release update varies by org. To get your org’s enforcement date, check the enforcement date for the “Finish Preparing for Step-Up Authentication Enforcement on Report Exports” release update in Setup. If you need more time, you can postpone enforcement by requesting a one-time 90-day extension.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note The option to request an extension becomes available 60 days before enforcement. If the enforcement date is more than 60 days away, Salesforce shows “Extension currently unavailable.”

**Why:** Salesforce is enforcing time-based step-up authentication for report exports. When a user exports a report, Salesforce requires the user to complete an MFA challenge. This requirement applies to all users, including users who log in through single sign-on (SSO). This org received an extension, and this release update reflects the updated enforcement date for this org. Reports and dashboard actions are a high-risk path for data exfiltration. Step-up authentication helps slow or block unauthorized exports by requiring stronger authentication, even after a user logs in with MFA.

When your extension expires, Salesforce enforces the “Require periodic step-up authentication when exporting or printing” session security level policy for Reports and Dashboards. When a user exports or prints a report, Salesforce requires them to complete a step-up authentication challenge, even if they recently logged in with MFA. SSO users can't satisfy the step-up requirement by completing MFA through their identity provider.

To complete the challenge, users can use any MFA verification method that Salesforce supports: passkeys, Salesforce Authenticator, or third-party one-time password (OTP) apps. Users without a registered verification method, including SSO users, can complete the challenge by using a one-time passcode sent to an eligible email address or mobile number on file. After the user completes step-up authentication, the default reauthentication period is 120 minutes. For more frequent challenges, set a shorter period.

Step-up authentication doesn't apply to these actions and features:

- Scheduled or subscribed reports
- Embedded reports and dashboards
- API access
- Login As sessions
- SOQL queries in Developer Console or Workbench
- Salesforce mobile app
- Report access for external Experience Cloud users

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Finish Preparing for Step-Up Authentication Enforcement on Report Exports, follow the testing and activation steps.

Identify users who export or print reports. Confirm that these users have an available verification method and that their email and mobile contact information is valid. If you need more time, request a self-service extension on the release update.

#### See Also

- [_Salesforce Help_: Request an Extension for a Release Update](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_extension.htm&language=en_US)
- [_Knowledge Article_: Prepare for the Upcoming Salesforce Step-up Authentication Requirements on Report Actions](https://help.salesforce.com/s/articleView?id=005321566&type=1&language=en_US)
- [_Salesforce Help_: Register an Identity Verification Method for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.basics_identity_register_verifiers.htm&language=en_US)
- [_Salesforce Help_: Update Personal Information](https://help.salesforce.com/s/articleView?id=xcloud.usersetup.htm&language=en_US)