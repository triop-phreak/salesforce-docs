---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b219437182762920e9d8a3bbf0bacad39b591e342e69f200c0339e54f43201d0
title: Self-Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_login_self_register.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_login_self_register.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bde73ae2530681f9c6b33354386ee038b327b391a6f97f875330b6cd4960a1d
description: The Self-Registration component lets users set up their accounts so that you don’t have to add each one manually. Users put their information into the form fields, and when they click Sign Up, an account is created for them. This component has a basic set of fields that you can customize, and you can add more fields.
products:
  - Experiences
release: "264"
---
# Self-Registration

The Self-Registration component lets users set up their accounts so that you don’t have to add each one manually. Users put their information into the form fields, and when they click **Sign Up**, an account is created for them. This component has a basic set of fields that you can customize, and you can add more fields.

For this component to appear, go to Experience Management and select **Administration** | **Login & Registration** | **Allow external users to self-register**.

1. Select the **Self Registration** component in the page that you're configuring.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Account ID | Enter the variable expression for the account ID to associate with new users. |
    | Start URL | Enter the path to the page that users see after they log in. This page is the home page for the site. |
    | Registration Confirmation URL | Enter the path to the page to display after the user submits the self-registration form. |
    | First Name Label | Enter the label text for the user’s first name. The default text is **First Name**. |
    | Last Name Label | Enter the label text for the user’s last name. The default text is **Last Name.** |
    | Email Label | Enter the label text for the user’s email address. The default text is **Email**. |
    | Password Label | Enter the text for the password field label. The default text is **Confirm Password**. |
    | Confirm Password Label | Enter the text for the field in which a user confirms the password. This field usually requests the user to retype the proposed password to make sure that it’s correct. |
    | Submit Button Label | Enter the text for the button to submit the form values. The default text is **Sign Up.** |
    | Include Password Field? | Select this option if you want self-registering users to pick their own passwords. Otherwise, password information is provided in the email that they receive after they submit the form. |
    | Extra Fields Field Set Name | Optionally, add fields to the form. If you’ve created a field set by using our API, enter the variable that’s associated with the field set here. For example, you can write code that creates a field set to collect a phone number or other information. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Self-Registration component:

![Sample Self Registration component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/login_self_register.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")