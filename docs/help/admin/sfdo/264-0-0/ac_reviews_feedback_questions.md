---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df97e845b1398dc551f8ad78c8950ba97601197fb7b94bff75772513a95e8bc2
title: Set Up Reviewer Feedback Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ac_reviews_feedback_questions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ac_reviews_feedback_questions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82756782aacd092f8fe233ea184dd92bd4522dc7814fdd1be312254514f7aa2a
description: Configure the questions that you want your reviewers to consider when they assess applicants.
products:
  - Education
release: "264"
---
# Set Up Reviewer Feedback Questions

Configure the questions that you want your reviewers to consider when they assess applicants.

- **[Learn About Custom Review Questions](https://help.salesforce.com/s/articleView?id=sfdo.ac_reviews_feedback_questions.htm&release=264.0.0&type=5)**  
    To help your institution find best-fit applicants, ask your application reviewers the right questions. That way, reviewers can align and focus on what matters most.
- **[Create Custom Fields for Review Questions](https://help.salesforce.com/s/articleView?id=sfdo.ac_reviews_feedback_questions.htm&release=264.0.0&type=5)**  
    From Setup, in Object Manager, create a custom field for each question that you want to ask on the Application Review object.
- **[Create a Field Set for Your Review Questions](https://help.salesforce.com/s/articleView?id=sfdo.ac_reviews_feedback_questions.htm&release=264.0.0&type=5)**  
    From Setup, in Object Manager, create a field set on the Application Review object for the custom fields you created. Follow the same steps you used to create field sets for Action Plan Items that are Tasks.
- **[Associate Your Field Set with the Review Component](https://help.salesforce.com/s/articleView?id=sfdo.ac_reviews_feedback_questions.htm&release=264.0.0&type=5)**  
    Edit the default Application Review Lightning record page to configure the Reviewer Feedback component.
- **[Configure Visibility Settings to Show Reviewers Specific Questions](https://help.salesforce.com/s/articleView?id=sfdo.ac_reviews_feedback_questions.htm&release=264.0.0&type=5)**  
    To show specific questions to certain reviewers, customize the visibility settings of the Reviewer Feedback component in Lightning App Builder. For example, create different questions for undergraduate and graduate applications. Or maybe you want to show subject-specific questions to reviewers in the Computer Science department. Keep your filter logic for visibility settings simple.

## Learn About Custom Review Questions

To help your institution find best-fit applicants, ask your application reviewers the right questions. That way, reviewers can align and focus on what matters most.

To set up custom review feedback questions, create custom fields for your questions, add them to a field set, and then configure the Reviewer Feedback component to show the field set. You can even configure the component's visibility settings so that only specific questions show for certain reviewers or when the application meets specific criteria.

For example, create a multi-picklist field called Core Skills and a picklist field called Writing Ability.

![Custom questions in the Reviewer Feedback component for Core Skills and Writing Ability.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/admissions_connect/images/application_review_feedback_component_custom.png)

## Create Custom Fields for Review Questions

From Setup, in Object Manager, create a custom field for each question that you want to ask on the Application Review object.

For more information, see [Create Custom Fields](https://help.salesforce.com/articleview?id=platform.adding_fields.htm&type=5).

### Considerations for Creating Custom Fields

- To make sure reviewers enter a value for a field before they submit their recommendation, select **Required** when you define the field. See [Require Field Input to Ensure Data Quality](https://help.salesforce.com/s/articleview?id=platform.fields_about_universally_required_fields.htm&type=5).
- Specify help text to provide reviewers with additional guidance for the question. For example, use help text to include details about how to use a rubric.
- Formula, Time, and dependent lookup fields aren't supported in the component.
- The component doesn't support individual record types.
- Rich-text fields provide plain text entry in the component.

## Create a Field Set for Your Review Questions

From Setup, in Object Manager, create a field set on the Application Review object for the custom fields you created. Follow the same steps you used to create field sets for Action Plan Items that are Tasks.

See [Set Up Application Requirements and Action Plans](https://help.salesforce.com/s/articleView?id=sfdo.ac_requirements_setup.htm&release=264.0.0&type=5 "Define the document types that applicants can upload, the fields and information that are visible to applicants, and the application requirements. Then, configure how to implement these elements together in the Admissions Connect components.").

### Considerations for Creating Field Sets

- The Comments and Admissions Recommendation fields always show in the component, even if you don't include them in the field set. If you do include these fields, the order you specify for them in the field set is what shows in the component. If you don't include them, the fields show in the component after the field set.
- Don't add these Application Review fields in the field set as they show as read-only in the component:
    
    - Applicant
    - Application Review Name
    - Owner
    - Reviewer
    - Submitted
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_note.png)
        
        Note We also recommend you don't add Review End Date. Updating this field automatically submits and closes the review without the user clicking **Submit My Recommendation**.
- You can specify a field in your field set as required, even if the field isn't universally required.
- Fields from related objects, like Application, aren't supported. For example, if you add the Application Term field to the field set, the component shows an error.
- Make sure to give your reviewers permissions to edit all the fields in the field set. Otherwise, the Reviewer Feedback component shows an error.

## Associate Your Field Set with the Review Component

Edit the default Application Review Lightning record page to configure the Reviewer Feedback component.

1. From the Lightning App Builder page, click the **Reviewer Feedback** component.
2. In the properties pane, enter the API name of your field set into the Feedback Field Set property.
3. Save your changes.

When you're done, open an Application Review record to see your questions in action.

### See Also:

[Customize the Lightning Record Page](https://help.salesforce.com/s/articleView?id=sfdo.ac_config_page.htm&release=264.0.0&type=5 "Customize page layouts, record page components, and more to make it easy for your staff to access and manage applications.")

## Configure Visibility Settings to Show Reviewers Specific Questions

To show specific questions to certain reviewers, customize the visibility settings of the Reviewer Feedback component in Lightning App Builder. For example, create different questions for undergraduate and graduate applications. Or maybe you want to show subject-specific questions to reviewers in the Computer Science department. Keep your filter logic for visibility settings simple.

For quick setup, we recommend that you edit the default Application Review Lightning record page and add multiple instances of the Reviewer Feedback component to the page. Then configure visibility settings for each instance of the component.

Alternatively, you can create multiple versions of the Application Review Lightning record page and assign each page based on user profiles. You can then also configure visibility settings for the component on each version of the page. If you use this approach, clone the default Application Review page to get started.

To configure the visibility of each instance of the component on the page:

1. In the properties pane for the Reviewer Feedback component, under Set Component Visibility click **Add Filter**.
2. Under Filter Type, click **Advanced**.
    
    You can also set up filters based on the Application Review record fields and the device type. The advanced filters give you the most flexibility.
3. Under Field, click **Select**.
4. Select a field type, then a field.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_tip.png)
    
    Tip Select **User** to filter by Department, Profile, Role, and License Type. Select **Permissions** to filter by standard and custom permissions. Select **Record** to filter by Application fields.
5. Click **Done**.
6. Select an Operator and enter a Value.
7. Click **Done**.
8. Save your changes.

After you’re done, test thoroughly to ensure that the component displays only once on the page for each group of reviewers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_note.png)

Note To set up custom questions in reviewer portals, specify a field set for the Feedback Field Set property in Experience Builder. Then, use audiences to assign component visibility. Some visibility filters that are available in Lightning App Builder aren't available in audience filters for Experience Builder.

### See Also:

[Dynamic Lightning Pages](https://help.salesforce.com/articleview?id=platform.lightning_page_components_visibility.htm&type=5)