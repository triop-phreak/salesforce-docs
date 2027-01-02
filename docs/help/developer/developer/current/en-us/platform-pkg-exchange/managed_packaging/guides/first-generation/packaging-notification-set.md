---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 120bedf00e86c614fb71f8653cace042af4ea4fc65b019f13295f0a994ed304b
title: Set the Notification Email Address
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/packaging-notification-set.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-notification-set.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 929380d24a7ed5eaf553b4f45166437ea63238485fda4a8d4b94955c2b3b6bb1
products:
  - AppExchange
---

# Set the Notification Email Address

Specify which address to email when a package installation, upgrade, or uninstallation fails.

Notifications are sent only for package versions that are uploaded after the address is added. For example, if you upload package version 1.0 and then set the notification address, notifications aren’t sent for failures related to version 1.0. Notifications start when version 2.0 is uploaded.

Also, you can’t change or remove the notification email address for the package after it’s been uploaded.

1.  To enable this feature, contact your Salesforce representative.

2.  From Setup, enter `Packages` in the Quick Find box, then select **Packages**.

3.  Click the package name, and then click **Edit** on the package detail page.

4.  Enter the email address to send notifications to, and click **Save**.

    ![Notification Setting in a Partner Org](https://developer.salesforce.com/media/pkg1_dev/isvforce_partner_notifications_email.png "Notifications for Package Errors Configured in a Partner Org")
