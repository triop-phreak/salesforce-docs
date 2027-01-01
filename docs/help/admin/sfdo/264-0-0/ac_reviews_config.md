---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 214f13618d69136d85b5ac7349d40aeb4ab4286402fc175862f6c4b2fa336ffa
title: Customize the Application Review Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ac_reviews_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ac_reviews_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4740daae90aa1bc70235dacfbf7192903195985b47e72e8664f74e457105703f
description: Review the application review setup and configure it to suit your staff’s tasks.
products:
  - Education
release: "264"
---
# Customize the Application Review Experience

Review the application review setup and configure it to suit your staff’s tasks.

- **[Review the Experience](https://help.salesforce.com/s/articleView?id=sfdo.ac_reviews_config.htm&release=264.0.0&type=5)**  
    As part of Admissions Connect set up, we recommend that you review what the application review experience is like for your admissions staff. Create a sample Application record and assign it Action Plans for one of your programs. Create an Application Review for a user who has the Admissions Connect - Review Applications for Internal Users permission set and another for a user with the Admissions Connect - Verify Applications permission set. Log in as those users and review their experience. Use these questions to help guide your assessment.
- **[Customize the Page](https://help.salesforce.com/s/articleView?id=sfdo.ac_reviews_config.htm&release=264.0.0&type=5)**  
    Update the page layouts, compact layouts, and Lightning record page as needed. If appropriate, make adjustments to your Application Material Mapping records.
- **[Configure the GPA Conversion Scale](https://help.salesforce.com/s/articleView?id=sfdo.ac_reviews_config.htm&release=264.0.0&type=5)**  
    To help application processors, the Admissions Connect GPA Converter converts applicants' incoming school GPA to a standard GPA scale.The default GPA scale is 4.0, but you can change the scale.
- **[Configure Advanced Features](https://help.salesforce.com/s/articleView?id=sfdo.ac_reviews_config.htm&release=264.0.0&type=5)**  
    Set up additional features to help your admissions staff stay focused and efficient.

## Review the Experience

As part of Admissions Connect set up, we recommend that you review what the application review experience is like for your admissions staff. Create a sample Application record and assign it Action Plans for one of your programs. Create an Application Review for a user who has the Admissions Connect - Review Applications for Internal Users permission set and another for a user with the Admissions Connect - Verify Applications permission set. Log in as those users and review their experience. Use these questions to help guide your assessment.

- Do the highlights panels on both the Application and Application Review pages show the fields you want?
- What buttons are displayed in the highlights panels? Do you want your admissions staff to take these actions? Are there actions missing?
- Are the requirements ordered as you expected in the navigation?
- Do you want admissions staff to see a list of other reviewers in the Reviewers tab?
- What happens if a reviewer comes back to an Application or Application Review record after they’ve submitted their Admissions Recommendation? What fields are shown when they click Edit? Should they be allowed to edit their own Review Comments after they’ve submitted a recommendation?

## Customize the Page

Update the page layouts, compact layouts, and Lightning record page as needed. If appropriate, make adjustments to your Application Material Mapping records.

See [Customize Record Pages for Admissions Connect](https://help.salesforce.com/s/articleView?id=sfdo.ac_config_page.htm&release=264.0.0&type=5 "Customize page layouts, record page components, and more to make it easy for your staff to access and manage applications.") and [Set Up Application Requirements and Action Plans](https://help.salesforce.com/s/articleView?id=sfdo.ac_requirements_setup.htm&release=264.0.0&type=5 "Define the document types that applicants can upload, the fields and information that are visible to applicants, and the application requirements. Then, configure how to implement these elements together in the Admissions Connect components.").

## Configure the GPA Conversion Scale

To help application processors, the Admissions Connect GPA Converter converts applicants' incoming school GPA to a standard GPA scale.The default GPA scale is 4.0, but you can change the scale.

The GPA Converter custom metadata type is included with the Admissions Connect and includes the following attributes:

- Converted GPA field
- GPA Scale field
- Education History Layout - Admissions Staff page layout
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_note.png)
    
    Note The Converted GPA field is included on the Education History Layout - Admissions Staff page layout, but you can add the field to any Education History page layout. Be sure to assign the layout to the necessary user profiles.

To change the scale used to convert GPAs:

1. From Setup, in the Quick Find box, enter Custom Metadata Types, and then select **Custom Metadata Types**.
2. Next to GPA Converter, click **Manage Records**.
3. Click **Edit** next to the default GPA Converter.
4. Update the GPA scale and save your changes. The Converted GPA field is recalculated for all Education History records.

![Change the GPA Scale from the GPA Converter Custom Metadata Type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/admissions_connect/images/ac_gpa_converter.png)

## Configure Advanced Features

Set up additional features to help your admissions staff stay focused and efficient.

Customize Review Questions

Show custom review feedback questions in the Reviewer Feedback component on Application Review records. You can even use visibility settings to show specific questions to different users or when Applications meet certain criteria. For detailed configuration steps, see [Set Up Reviewer Feedback Questions](https://help.salesforce.com/s/articleView?id=sfdo.ac_reviews_feedback_questions.htm&release=264.0.0&type=5 "Configure the questions that you want your reviewers to consider when they assess applicants.").

Add Document Verification Buttons

Give your admissions staff Accept and Reject buttons to verify documents directly from the Admissions Connect components. For detailed configuration steps, see [Set Up Quick Document Verification](https://help.salesforce.com/s/articleView?id=sfdo.ac_reviews_doc_verification.htm&release=264.0.0&type=5 "Let verifiers and other members of your admissions staff verify application documents directly from the Application Checklist and Reviewer Application Reader components or the Document Checklist Item record page. From the Document Checklist Item record page, admissions staff can also upload new versions of documents and automatically see the updated document in the preview.").