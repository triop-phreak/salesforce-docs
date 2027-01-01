---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 938d1a18655caa557baef696ece3f014eb5e8d24d76dc4fc45a667580dea01a5
title: Education Data Architecture Summer '22 Release Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/rn_eda_education_data_architecture_release_notes_238.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.rn_eda_education_data_architecture_release_notes_238.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 930e14e528a53d9c6d6ac8e228f46f56506fb961dbf75e7181708c67781231fa
description: Learn what's in Education Data Architecture (version 1.120) in Summer '22.
products:
  - Education
release: "264"
---
# Education Data Architecture Summer '22 Release Notes

Learn what's in Education Data Architecture (version 1.120) in Summer '22.

- **[Changes](https://help.salesforce.com/s/articleView?id=sfdo.rn_eda_education_data_architecture_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the enhancements in Education Data Architecture (version 1.120) in Summer '22.
- **[Issues Closed](https://help.salesforce.com/s/articleView?id=sfdo.rn_eda_education_data_architecture_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the issues that we fixed in Education Data Architecture (version 1.120) in Summer '22.
- **[New Metadata](https://help.salesforce.com/s/articleView?id=sfdo.rn_eda_education_data_architecture_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new metadata in Education Data Architecture (version 1.120) in Summer '22.

## Changes

Learn about the enhancements in Education Data Architecture (version 1.120) in Summer '22.

- **[Fixes and Other Enhancements](https://help.salesforce.com/s/articleView?id=sfdo.rn_eda_education_data_architecture_release_notes_238.htm&release=264.0.0&type=5)**  
    Review the fixes and minor enhancements in Education Data Architecture (version 1.120) in Summer '22.
- **[Guidance Center](https://help.salesforce.com/s/articleView?id=sfdo.rn_eda_education_data_architecture_release_notes_238.htm&release=264.0.0&type=5)**  
    If you are a new Salesforce customer, look for Guidance Center to help you to understand how to get started with setting up your org, and to be sure that you have a successful Salesforce implementation. Guidance Center is an in-app hub for admins to access resources for common tasks. We have built new EDA specific guidance so that admins of EDA orgs can get information on preparation, implementation best practices, and customization options.

### Fixes and Other Enhancements

Review the fixes and minor enhancements in Education Data Architecture (version 1.120) in Summer '22.

- We changed the default affiliation mappings from English field labels to field API names in the installer script.
- We added Feature Telemetry to track Accounts Without Contacts, Affiliations, Application Window Validation, Error Notifications, Program Enrollment, and Seasonal Address. Read more about EDA Telemetry here: [EDA Feature Telemetry](https://help.salesforce.com/s/articleview?id=sfdo.eda_eda_feature_telemetry.htm).
- We fixed a bug that caused the error message for insufficient permissions in EDA Settings to appear in the center of the page.
- We fixed a bug that prevented EDA users from merging records in Contact and Account without having to disable DoNotDelete custom settings.
- In Education History, to avoid confusion with other object names, we've changed the name of the **Credential Details** section to **Diploma, Degree, Certification Details**. Existing customers will need to update their Education History page layouts to get this change. Learn about updating page layouts in [Display a New Custom Object After a Product Release](https://help.salesforce.com/s/articleview?id=sfdo.eda_display_cust_obj_post_rel.htm) .
- We fixed a bug that required users to manually refresh the Education Cloud Settings page to see the latest unmapped record types when creating new auto enrollment program mappings.

### Guidance Center

If you are a new Salesforce customer, look for Guidance Center to help you to understand how to get started with setting up your org, and to be sure that you have a successful Salesforce implementation. Guidance Center is an in-app hub for admins to access resources for common tasks. We have built new EDA specific guidance so that admins of EDA orgs can get information on preparation, implementation best practices, and customization options.

Learn more about [Guidance Center](https://trailhead.salesforce.com/en/content/learn/modules/guidance-center-quick-look).

## Issues Closed

Learn about the issues that we fixed in Education Data Architecture (version 1.120) in Summer '22.

- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000002dl9wqaq&title=list-index-out-of-bounds-error-is-thrown-when-updating-primary-faculty-on-2-course-offerings-in-the-same-transaction): List index out of bounds error is thrown when updating primary faculty on two course offerings in the same transaction.
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000002dl9mqaq&title=error-notifier-no-limit-on-error-soql-query-can-result-in-50-000-row-limit-or-heap-size-errors): Error Notifier: No LIMIT on Error SOQL Query Can Result In 50,000 Row Limit or Heap Size Errors.
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000002dl9rqaq): We fixed a typo for the word "Military" in the description and help text of the Military Background custom field on Contact.
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000000xyrbqay): Unable to edit accounts when using any language other than English.

## New Metadata

Learn about the new metadata in Education Data Architecture (version 1.120) in Summer '22.

- **[Permission Set (unpackaged)](https://help.salesforce.com/s/articleView?id=sfdo.rn_eda_education_data_architecture_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new unpackaged permission set in Education Data Architecture (version 1.120) in Summer '22.
- **[Apex Class](https://help.salesforce.com/s/articleView?id=sfdo.rn_eda_education_data_architecture_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new Apex classes in Education Data Architecture (version 1.120) in Summer '22.

### Permission Set (unpackaged)

Learn about the new unpackaged permission set in Education Data Architecture (version 1.120) in Summer '22.

- Internal\_Only\_for\_Testing

### Apex Class

Learn about the new Apex classes in Education Data Architecture (version 1.120) in Summer '22.

- EDASpring22ReleaseGate.cls
- EDASpring22ReleaseGate\_TEST.cls