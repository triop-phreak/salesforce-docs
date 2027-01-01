---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 441eae95175407fa76d09d61cc9297883a39e0607f888e803d89fcc33219e1cd
title: Forgot Password
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_login_forgot_password.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_login_forgot_password.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef6caf296f081af83beb3b0194fa75587ffea0b3060d96817d5f2a65b6dfa7b7
description: Use the Forgot Password component to let users request a new password.
products:
  - Experiences
release: "264"
---
# Forgot Password

Use the Forgot Password component to let users request a new password.

Sometimes users forget their existing passwords and need a new one. The Forgot Password component gives users the ability to get one without contacting an administrator. The user enters the username that’s associated with the account, clicks the button, and gets email instructions for resetting the password.

1. Select the **Forgot Password** component in the page that you're configuring.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Check Email URL | Enter the view or path to the page that notifies the user when the password has been reset and an email has been sent. |
    | Username Label | Enter the text that appears in the field where the user enters a valid username, which can be in the form of an email address if users are identified that way. |
    | Submit Button Label | Enter the text for the button that the user clicks to make the password reset request. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Forgot Password component:

![A Forgot Password example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/login_forgot_password_component.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")