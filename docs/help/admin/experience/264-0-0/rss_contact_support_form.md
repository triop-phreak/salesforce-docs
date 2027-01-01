---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a1511b0d1ec692856348086571a1144bb55cb7ce6ec27b91c76a9e8a2ab5737
title: Contact Support Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_contact_support_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_contact_support_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f5c945adc91de379b3676aac5b43858ef36660dd5d449bf315188f2e5c94437
description: The Contact Support Form allows guest and authenticated users to create cases from a site. It works with the Case Deflection component to help site members find articles and discussions to answer questions as text is being entered into the form.
products:
  - Experiences
release: "264"
---
# Contact Support Form

The Contact Support Form allows guest and authenticated users to create cases from a site. It works with the Case Deflection component to help site members find articles and discussions to answer questions as text is being entered into the form.

If you built your Experience Cloud site before Spring \`18, you could be using the Create Case Form component. A revamped version, ushered in with Spring \`18, has split the component into two: the Contact Support Form and the Case Deflection components. We recommend you update your existing site to use the new components, as future updates and improvements are made on Contact Support Form and Case Deflection. Moreover, the new components allow you to use the Case Deflection Dashboard to verify the efficacy of your site’s case deflection.

[Check out this topic](https://help.salesforce.com/s/articleView?id=experience.rss_migrate_to_support_components.htm&release=264.0.0&type=5 "If you built your Experience Cloud site before Spring `18, you could be using the Create Case Form component. A revamped version, ushered in with Spring `18, has split the component into two: the Contact Support Form and the Case Deflection components. We recommend you update your existing site to use the new components, as future updates and improvements are made on Contact Support Form and Case Deflection. Moreover, the new components allow you to use the Case Deflection Dashboard to verify the efficacy of your site’s case deflection.") if you want to migrate to the new components.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note A few things to keep in mind when using the Contact Support Form component:

- Feed items aren’t generated for attachments when you create a case with the Contact Support Form component.
- When you configure the case page layout for your site, specify that some fields are required. Adding required fields to the layout ensures that customers don’t accidentally submit cases with empty fields.
- Fields with the data type `lookup`, such as Contact Name, Account Name, and custom lookup fields, aren’t supported for guest users.
- Automatic triggers that change record ownership can affect what object details are visible to users or where the details are displayed. For example, if you create a case using the Contact Support Form component and an automatic trigger changes the case owner, the case record ID appears in the Case Number field.

1. Select the **Case Deflection** component in the page you're configuring.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | **General Settings** | Click to expand the section with general setting properties. |
    | Title | Text that displays at the top of the form customers use to create a case. The default is **Contact Customer Support**. |
    | Subtitle | Subtitle at the top of the form that customers use to create a case. The default is **Tell us how we can help**. |
    | **Performance Settings** | Click to expand. |
    | Create Cases in Batches | A global action that allows users to create cases in batches, rather than one at a time. Batching creation increases the number of cases that can be created at a time for high-volume sites. |
    | **Authenticated Users** | Click to expand. |
    | Global Action | A global action that allows users to create cases. The global action must be a Create a Record type, and on the case object. |
    | Configure global actions for authenticated users | Link to the area in Salesforce Setup where you can create global actions. |
    | Attach files | Select to allow users to attach files to their cases. They can upload up to 10 files. |
    | File Upload Button Label | Label for the button to allow customers to upload files. Default text is Upload File. |
    | **Guest Users** | Click to expand. |
    | Global Action | A global action that allows guest users to create cases. The global action must be a Create a Record type, and on the case object. |
    | Configure global actions for guest users | Link to the area in Salesforce Setup where you can configure global actions for guest users. |
    | **Confirmation Text** | Click to expand. |
    | Confirmation Title | The title at the top of the page confirming that a case was created. Default text is **Your case was created.** |
    | Confirmation Subtitle | More information under the confirmation title, after a case was created. Default text is **We’ll get back to you soon.** |
    | Case Summary | Shows the case subject and case number for the user’s future reference. |
    | Show Call to Action button | Select this option to have folks take a follow-up action after filing a case. |
    | Call to Action | The URL of the site you want users to see after filing a case. |
    | Call to Action Text | Call to action text label, based on what you want users to do. |
    | Call to Action Button Text | Text label for the call to action button. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Contact Support Form component:

![Contact Support Form component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/rss_contact_support_form.png)