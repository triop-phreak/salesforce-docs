---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86a923564688406c02472e89e426e1940fb7bf2e73e03b02edc776e541161e5e
title: Install Notifications for Unauthorized Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/pd-packaging-install-notification.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/pd-packaging-install-notification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf2800a78afe5dcb10ed100a64a9983805b0069dff929fe978f2a8da5b3a67b8
products:
  - AppExchange
---

# Install Notifications for Unauthorized Managed Packages

When you distribute a managed package that ISV Partner Program hasn’t authorized, we notify customers during the installation process. The notification is removed after the package is approved.

![A view of the unauthorized package notification and acknowledgement checkbox during the installation process.](https://developer.salesforce.com/media/shared/package_install_notification.png)

The notification appears when customers configure the package installation settings (1). Before customers install the package, they must confirm that they understand that the package isn’t authorized for distribution (2).

The notification displays when a managed package:

- Has never been through security review or is under review
- Didn’t pass the security review
- Isn’t authorized by ISV Partner Program for another reason

If the ISV Partner Program approves the package, it’s authorized for distribution, and the notification is removed. When you publish a new version of the package, it’s automatically authorized for distribution.

For information about the ISV Partner Program and its requirements, visit the [Salesforce Partner Community](https://partners.salesforce.com/s/education/general/Partner_Program).
