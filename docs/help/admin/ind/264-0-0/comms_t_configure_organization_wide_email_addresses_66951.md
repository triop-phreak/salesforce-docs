---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68633373dbe72e3cebcfc25daf9a6af356f539c23f13a85b9471588e6ab16879
title: Configure Organization-Wide Email Addresses for Multiplay Subscription Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_configure_organization_wide_email_addresses_66951.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_organization_wide_email_addresses_66951.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7521898bb0a514ba8812184d1914d040dd3f92912a582ed0f20c9a1d1019355a
description: Define and manage organization-wide addresses. The organization-wide email address is used by Multiplay Subscription Management when sending emails to users. For example, the email that allows users to set their passwords uses the email address that you specify here as the From address.
products:
  - Communications
release: "264"
---
# Configure Organization-Wide Email Addresses for Multiplay Subscription Management (Managed Package)

Define and manage organization-wide addresses. The organization-wide email address is used by Multiplay Subscription Management when sending emails to users. For example, the email that allows users to set their passwords uses the email address that you specify here as the From address.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

1. From Setup, enter Organization-Wide Addresses in the Quick Find box, then select **Organization-Wide Addresses**.
2. Click **Add** next to User Selectable Organization-Wide Email Addresses.
3. Enter a display name.
4. Enter an email address.
5. Click **Save**.
6. Salesforce sends you a verification email.
7. Verify your email address by clicking the link in the email that Salesforce sends to you.
8. In the App Launcher, go to All Items and click **OmniStudio Integration Procedures**.
9. Click **SFI-SendResetPasswordLinkIP**.
10. Click **Create Version**.
11. Under Structure, click all email action components. For example, in SFI-SendResetPasswordLinkIP, the email action component is **SendPasswordRestLink**.
12. In Org Wide Email Address, enter the display name that you specified earlier and click **Save**.
13. Activate the new version of the integration procedure.
14. Repeat these steps for the following integration procedures:
    
    - SFI-ChangeNumberEmailNotification
    - SFI-SendEmailBarUnBarDevice
    - SFI-SendSuspendResumeEmail
    - SFI-SendWelcomeEmail