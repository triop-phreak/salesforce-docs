---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a22464518ae55f6e62427ba1ce9de9f9694d8eb664ea6c955a5fe9f42eb12e4
title: Configure Invitation URLs to Open on External Websites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/uc10-configure-url-prefix.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc10-configure-url-prefix.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6ee92f03a12d31d2a148499a2bd545c74f85689409865c4fd0d9ba3990e4625
products:
  - Scheduler
---

# Configure Invitation URLs to Open on External Websites

Admins can add a URL prefix to an invitation URL to directly open the invitation on an external website.

1.  Set up your website in the Invitation URL Prefix flow attribute.

    For more information, see [Flow Screen Component: Select Service Appointment Time](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_srvc_appt_time.htm&type=5).

    ![Invitation URL prefix attribute in flow](https://developer.salesforce.com/media/salesforce-scheduler-dev-guide/ls_invitation_URL_prefix_attribute.png)

2.  Prefix the invitation URL with your website's domain address in the `https://YourSiteDomain/SiteURL` format.


After you prefix the invitation URL in the flow, activate the flow and generate the appointment invitation URL.

