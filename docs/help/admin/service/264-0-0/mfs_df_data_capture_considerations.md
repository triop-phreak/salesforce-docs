---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa817bd4336ecd4992e23fd77a720094d5d2a28a1a72bb1294b1896c1b5c4706
title: Considerations for Discovery Framework-Based Data Capture with Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_df_data_capture_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_df_data_capture_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c68fd4dd3db78d2b3216230c3e58a465dbf337d1d2a89e15f64f3e24fba8853
description: You must consider certain points when you work with the Discovery Framework-based data capture forms.
products:
  - Field Service
release: "264"
---
# Considerations for Discovery Framework-Based Data Capture with Field Service Mobile App

You must consider certain points when you work with the Discovery Framework-based data capture forms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Field Service, Discovery Framework, Discovery Framework Import or Export, and Discovery Framework Data Capture Flow are enabled</td></tr></tbody></table>

Keep these points in mind when you work with the Discovery Framework-based data capture forms.

- The forms are designed for mobile users, so keep them concise so that they can fill the forms on smaller screens.
- To ensure a smoother experience when mobile workers gather data by using the Discovery Framework-based data capture forms, they must always keep the Field Service mobile app up-to-date.
- Discovery Framework-based data capture relies on Briefcase Builder to prime records for offline use. See [Briefcase Builder](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_overview.htm&type=5&language=en_US).
- To launch and submit forms, your mobile workers need Read access to the Assessment Question and Assessment Question Version objects. They also need Create access to the Assessment and Assessment Question Response objects.
- Only admin profiles and users with the Manage Flow permissions can associate a Discovery Framework Data Capture flow to the Form junction object.
- By using a custom quick action, your users can launch Discovery Framework Data Capture forms only on Salesforce record pages but not in the Field Service mobile app.
- When you create expressions to define conditional visibility for questions, you can't use the output of other questions in the expressions. Use external data sources or user profile information to define which questions are visible.
- Responses to form questions are first stored in an assessment staged data record. So, your users need Create access on the Assessment Staged Data object to store the responses in the assessment staged data record after they submit a form. If the responses are valid, Salesforce creates the final assessment and assessment question response records. However, if the submitted form responses contain errors, your users should review, validate, and edit the incorrect responses in the assessment staged data record. Therefore, your users need Edit access on the Assessment Staged Data object.
- When mobile workers submit a form, the responses are stored in the Response field on the assessment staged data record as JSON data. This field has a limit of 131,072 characters, and exceeding this limit causes errors or data truncation. Make sure that the JSON data doesn’t exceed the maximum size limit.
- To check if the responses in a submitted form have errors, create a custom trigger on the Assessment Staged Data object. The trigger checks the Response Processing Status field. If the status changes to Failed, the user gets notified to resolve the errors in the form responses.

#### See Also

- [Considerations for Working with Discovery Framework and Assessments](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_considerations_for_creating_questions.htm&language=en_US)
- [AssessmentQuestion Metadata API Type](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/meta_assessmentquestion.htm)