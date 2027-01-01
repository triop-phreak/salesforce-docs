---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d2c63a26847c332b58c58e72052a68cd5045d6cc7cb69cc5192c5356fb47df5
title: Build Out an Admissions Connect Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ac_portal_build.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ac_portal_build.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00e2d08c005920d182f44d7d8eff22d0ff63346db94f2dc476cd5575e37b0744
description: Every portal is different. It’s up to you and your admissions staff to decide what works best for your reviewers and applicants. When building your portal, refer to the Admissions Connect Components reference for a list of components that are supported in Experience Builder.
products:
  - Education
release: "264"
---
# Build Out an Admissions Connect Portal

Every portal is different. It’s up to you and your admissions staff to decide what works best for your reviewers and applicants. When building your portal, refer to the Admissions Connect Components reference for a list of components that are supported in Experience Builder.

See [Admissions Connect Components](https://help.salesforce.com/s/articleView?id=sfdo.ac_components.htm&release=264.0.0&type=5 "Admissions Connect comes with custom components that are used in the Lightning record pages provided with Admissions Connect. Some components are available in Lightning App Builder as well as Experience Builder. Use this article as reference when creating new pages or if you want to know more about the components.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_note.png)

Note Admissions Connect components used in applicant portals support mobile devices. Components used in reviewer portals do not

- **[Add Applications to an Applicant Portal](https://help.salesforce.com/s/articleView?id=sfdo.ac_portal_build.htm&release=264.0.0&type=5)**  
    When adding Applications to an applicant portal, consider these recommendations. If you used the applicant portal template that we provided, some steps are done for you.
- **[Add Application Reviews to a Reviewer Portal](https://help.salesforce.com/s/articleView?id=sfdo.ac_portal_build.htm&release=264.0.0&type=5)**  
    When adding Application Reviews to a reviewer portal, consider some recommendations.

## Add Applications to an Applicant Portal

When adding Applications to an applicant portal, consider these recommendations. If you used the applicant portal template that we provided, some steps are done for you.

If applicants are likely to have only a single Application for a given Term or school year, make sure that applicants can easily access their Application record from the Home page. For example, include a navigation item that goes directly to the Application detail page.

If applicants are likely to have multiple Applications for a given Term or school year, include a list of Applications for the applicant on your Home page, or add a navigation item that goes to a page with the Application list view.

If you include a list of Applications on the Home page, edit the Application page and your portal settings to ensure that applicants don’t see the Assign Reviewers button and other list view actions. Complete these steps.

1. On the Application page, in the Record List component’s header properties, deselect **Show list actions** and **Allow inline edit**.
2. In the Administration workspace, go to the Pages area and click **Go to Force.com**. In the list of Site Visualforce Pages, make sure that the BulkReviewerManagement page is not selected.
3. From Setup, verify that profiles or permission sets that you assign to applicants don’t include access to the BulkReviewerManagement Visualforce page. By default, the Admissions Connect - Submit Applications permission set doesn’t include this access.

Here's a sample Home page that shows a list of Application records.

![Sample applicant portal home page featuring a list view for Applications](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/admissions_connect/images/applicant_portal_application_listview.png) 

Next, create a page for Applications. 

1. Update the Application detail page layout to use the “1 full-width column” layout.
2. In the header region, add the Applicant Application Header component.
3. In the main region, add the Applicant Application Viewer component.

The resulting Application page looks something like this.

![Sample Application record in an applicant portal featuring the Applicant Application Viewer component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/admissions_connect/images/applicant_portal_application_page.png)

If an applicant accesses the Application page from their mobile phone, the page looks like this:

![Sample Application record displayed on mobile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/admissions_connect/images/applicant_portal_mobile.png)

Remember that what an applicant sees in their Application record is determined by the settings of the Application Material Mapping records for the coordinating Action Plan Templates and Action Plan Template Items and their User permissions. For details about applicant portal settings and security, see [Set Up Application Requirements and Action Plans](https://help.salesforce.com/s/articleView?id=sfdo.ac_requirements_setup.htm&release=264.0.0&type=5 "Define the document types that applicants can upload, the fields and information that are visible to applicants, and the application requirements. Then, configure how to implement these elements together in the Admissions Connect components.") and [Set Up Security for an Admissions Connect Portal](https://help.salesforce.com/s/articleView?id=sfdo.ac_portal_security.htm&release=264.0.0&type=5 "Define the data that your portal users can access.").

## Add Application Reviews to a Reviewer Portal

When adding Application Reviews to a reviewer portal, consider some recommendations.

Set up your Home page to include a list view of Application Reviews. That way, reviewers immediately see what applications are assigned to them.

- Update the Home page layout to use the “1 full-width column” layout.
- In the main region, add the Record List component and configure it for Application Reviews.

The resulting Home page might look something like this.

![Home page of the Admissions Reviews portal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/admissions_connect/images/portal_reviews_home_page.png)

Create a page for Application Reviews that looks similar to the default Lightning record page for Application Reviews in the Admissions Connect app.

- Update the Application Review detail page layout to use the “2 columns, 2:1 ratio” layout.
- In the header region, add the Record Banner component.
- In the main region, add the Reviewer Application Reader component.
- In the right column, add the Reviewer Feedback component.
- Optionally, add the Record List component under the Reviewer Feedback component and configure it for Application Reviews. That way, reviewers can easily navigate to their next review from the current page.

The resulting Application Reviews page might look something like this.

![Application Review page of the Admissions Reviews portal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/admissions_connect/images/portal_reviews_application_review_page.png)

If your external reviewers can assign Application Reviews, consider adding the [Reviewer Management](https://help.salesforce.com/s/articleView?id=sfdo.ac_components.htm&release=264.0.0&type=5 "Admissions Connect comes with custom components that are used in the Lightning record pages provided with Admissions Connect. Some components are available in Lightning App Builder as well as Experience Builder. Use this article as reference when creating new pages or if you want to know more about the components.") component to the portal.

To help your reviewers stay focused and engaged with applications, consider creating page variations for different audiences. For example, you might want reviews to look different for coaches than for alumni. Or you might want to display different review questions to different groups of reviewers.

See Also:

[Personalization Using Audience Targeting](https://help.salesforce.com/articleview?id=community_builder_page_visibilty_overview.htm) in Salesforce Help