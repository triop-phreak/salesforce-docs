---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5f7422c09d5e3fc5b07559ea3bd22021939adcddc64b48859dcf513696697ac
title: Case Comments Publisher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_case_publisher.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_case_publisher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5817f56c26204aaa20466aba58936db8dd0a5573c39ac9afd16c4c2c9f4f560
description: Use the Case Comments Publisher component to let customers and agents collaborate using comments on cases. Your customers can open cases, post comments, upload attachments, and check the status of their cases from any of their devices.
products:
  - Experiences
release: "264"
---
# Case Comments Publisher

Use the Case Comments Publisher component to let customers and agents collaborate using comments on cases. Your customers can open cases, post comments, upload attachments, and check the status of their cases from any of their devices.

The component provides a chronological, filterable list of comments your customers and agents have had within the context of a case. It includes case activities, internal and external comments, attachments, and status changes. When authenticated users add a comment to a case, they can add a file to the case as an attachment. So when a customer creates a case using a mobile phone, they can take a picture with their phone's camera and attach it to the case.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Users must have edit access on cases in order to attach files with the Case Comments Publisher component.

By default, users can attach any supported file type that is 5 MB or less. You can restrict the types of files that users can upload by changing the default values for content types on the Library tab.

1. Select the **Case Comments Publisher** component in the page you're configuring.
2. To configure properties for the component, select the Properties pane:
    
     
    | Property | Details |
    | --- | --- |
    | Case ID | Leave the default query string for the unless you plan to customize the component and add your own query string. The system uses the query string in this field to return the Case ID. |
    | Publisher Placeholder Text | Enter the text that appears in the search bar. The default value is **Write a new comment...**. |
    | Mobile Header Text | Enter the text that appears as the header for mobile users. Mobile and tablet see the text as the header for the comment text area. |
    | Can Attach Files | Lets users attach a file to the comment. |
    | Post Button Label | Enter the text for the button that submits the case or comment. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Case Comments Publisher component:

![Case Comments Publisher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/case_publisher.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")