---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa124cc92adfaa1f88072f1ba3819ad1a2f90efc745d74f0d14ec4d6f08631a1
title: Configure Canvas Plugin for External Client App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_security_canvas_external_client_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_canvas_external_client_app.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50b895c3011db0aab8ec61e985beaee36065680fd3ae2e17bc6c8959ef9decfe
description: You can now create a Canvas app using the external client app framework, which is a more secure and modern replacement for connected apps. Existing connected apps with Canvas integrations continue to function normally, including those that are packaged and deployed. We recommend using external client apps for all new Canvas integrations.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Configure Canvas Plugin for External Client App

You can now create a Canvas app using the external client app framework, which is a more secure and modern replacement for connected apps. Existing connected apps with Canvas integrations continue to function normally, including those that are packaged and deployed. We recommend using external client apps for all new Canvas integrations.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Performance, Unlimited, and Developer editions.

**Why:** With an external client app, you get full metadata compliance and second-generation packaging (2GP) support, with package installation and creation performance that's substantially faster than connected apps. Your Canvas app must now be installed in an org before they can be used.

**How:** You can create a Canvas app using the external client app framework in one of several ways from Setup.

- **Canvas App Previewer**: Create a “hello world” Canvas app on Heroku using the Java or Ruby template, while creating the corresponding external client app in Salesforce.
- **External Client App Manager**: Create an external client app with OAuth settings and configure its Canvas app settings.

Additionally, you can deploy or retrieve the Canvas external client app from an org using an SFDX project.

#### See Also

- [Creation of New Connected Apps Is Disabled by Default](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_identity_connected_app_creation_disabled.htm&release=260&type=5 "The ability to create new connected apps is disabled by default for all Salesforce orgs. This change improves security by removing the risks associated with connected apps. This update does not affect any existing connected apps, which will continue to function normally. Also, packaged, existing connected apps that are deployed in a new org aren't affected. We recommend using external client apps for all new integrations and migrating existing connected apps to external client apps.")
- [_Salesforce Help_: Create an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&language=en_US)
- [_Canvas Developer Guide_: Quick Start](https://developer.salesforce.com/docs/atlas.en-us.platform_connect.meta/platform_connect/quick_start_simple_intro.htm)