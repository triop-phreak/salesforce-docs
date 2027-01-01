---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23a0f2cebc370c623dcdc460e394d0d8aad26b9404ce60f0d8175ed900128ee2
title: Login Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_login_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_login_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 356632ac550ee21977111f20356cb6000e3b6feb24c73579b9582cbc8295be3f
description: Let users log in with login fields for a username and password and a button for submitting both.
products:
  - Experiences
release: "264"
---
# Login Form

Let users log in with login fields for a username and password and a button for submitting both.

The **Login Form** component is a simple username and password form that lets users with an existing account log in to the site.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note If the site administrator deselects the username and password checkbox on the **Administration** | **Login & Registration** page in Experience Management, the Login Form doesn’t appear in the published site. For more information, see “Customize Your Experience Cloud Site’s Login Experience” in Salesforce Help.

1. Select the **Login Form** component in the page that you're configuring.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Start URL | Enter the path to the page that users see after they log in successfully. This page is the home page for the site. |
    | Username Label | Enter the text for the username field label. The default text is **Username**. |
    | Password Label | Enter the text for the password field label. The default text is **Password**. |
    | Login Button Label | Enter the text for the button that the user clicks to submit the login request. The default text is **Log in**. |
    | Forgot Password Link Label | Enter the text for the link to the page where users can request a password reset. The default text is **Forgot your password?** |
    | Forgot Password URL | Enter the page where users can request a password reset. |
    | Self Register Link Label | Enter the text for the link to the page where users can complete a self-registration form. The default text is **Not a member?** |
    | Self Register URL | Enter the page where users can complete a self-registration form. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Login Form component:

![Sample Login Form component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/login_login_form.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")