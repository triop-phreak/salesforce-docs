---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea784f2f6107cae7c5e2dd03927e5bf74b0669ba4e8741093fbd938f28e38d1c
title: Insurance Summer '23 Release Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_summer_23_release_notes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_summer_23_release_notes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 119edf5fe07c56c958480b04e583b7b0732e538e14e392c0a33e3c6c0b7d3e83
description: Show the right product details to exactly the right users with profile-based and user-specific rules. Simplify workflows with the enhanced Policy Term Standing and Group Benefits Enrollment Lightning web components. Streamline expense processing for claims adjusters with coverage-specific attributes. Reduce errors by indicating required attributes on Claim Involved Injuries and Claim Damage Property record types.
products:
  - Insurance
release: "264"
---
# Insurance Summer '23 Release Notes

Show the right product details to exactly the right users with profile-based and user-specific rules. Simplify workflows with the enhanced Policy Term Standing and Group Benefits Enrollment Lightning web components. Streamline expense processing for claims adjusters with coverage-specific attributes. Reduce errors by indicating required attributes on Claim Involved Injuries and Claim Damage Property record types.

- **[Customize the Expense Item Form to Enhance Usability](https://help.salesforce.com/s/articleView?id=ind.insurance_customize_the_expense_line_item_form_to_enhance_usability.htm&release=264.0.0&type=5)**  
    Claims adjusters can process expenses more efficiently by using forms that show only the attributes specific to coverage in the expense line item form.
- **[Customize Optional Coverage Rule Selections Based on User Profiles](https://help.salesforce.com/s/articleView?id=ind.insurance_customize_optional_coverage_rule_selections_with_user_profiles.htm&release=264.0.0&type=5)**  
    Automatically select Required Coverage or Default Selected optional coverage rules for users based on their user profile. For example, when a Customer Service Representative creates a car insurance quote, have the Rental Car coverage selected automatically. When a Sales Agent creates a quote, list Rental Car coverage as available for selection but not selected automatically.
- **[Display Attribute Messages Based on User Profiles](https://help.salesforce.com/s/articleView?id=ind.insurance_display_attribute_messages_based_on_user_profile.htm&release=264.0.0&type=5)**  
    Show users product attribute messages based on their user profile. For example, when a Customer Service Representative creates an auto insurance quote, display a message alerting them that the Good Student attribute is subject to GPA verification. When a Sales Agent creates a quote, don’t display the message.
- **[Display Optional Coverage Rule Messages Based on User Profiles](https://help.salesforce.com/s/articleView?id=ind.insurance_display_optional_coverage_rule_messages_based_on_user_profile.htm&release=264.0.0&type=5)**  
    Show users optional coverage validation rule messages based on their user profile. For example, when a Customer Service Representative creates an auto insurance quote, display a message on the Rental Car optional coverage rule stating that rental car users must be over 21 years old. When a Sales Agent creates a quote, don’t display the message.
- **[Enhanced User Experience and Performance for Policy Terms Standing](https://help.salesforce.com/s/articleView?id=ind.insurance_enhanced_user_experience_and_service_performance_for_policy_terms_standing.htm&release=264.0.0&type=5)**  
    We've enhanced the Policy Terms Standing card to show policy terms separately in Policy Details and Coverage Details sections. The Policy Details section displays terms standing at the policy level and policy coverage level without any participant or asset ID. The Coverage Details section shows the list of participants or assets that belong to the `policyId` and retrieves the current standings for the selected `insuredId` at the coverage level.
- **[Hide Attributes or Attribute Values Based on User Profiles](https://help.salesforce.com/s/articleView?id=ind.insurance_hide_attributes_or_attribute_values_based_on_user_profile.htm&release=264.0.0&type=5)**  
    Hide product attributes or attribute values from users based on their user profile. For example, when a Customer Service Representative creates an auto insurance quote, hide the Rental Car Limit attribute by using attribute rules. However, when a Sales Agent creates a quote, show the Rental Car Limit attribute.
- **[Set Attribute Required Field Validation for Claim Product Models](https://help.salesforce.com/s/articleView?id=ind.insurance_support_attribute_required_field_validation_for_claim_product_models.htm&release=264.0.0&type=5)**  
    You can now set the **Required** field indicator on attributes for Claim Involved Injury and Claim Damaged Property record types. This configuration on the claim product model enforces at runtime when claim item records are displayed on the participant card claim item page.
- **[Show Optional Coverages Based on User Profiles](https://help.salesforce.com/s/articleView?id=ind.insurance_show_optional_coverages_based_on_user_profiles.htm&release=264.0.0&type=5)**  
    Control which users can see optional coverages with profile-based eligibility rules. For example, when a Customer Service Representative creates an auto insurance quote, show the Rental Car coverage as available for selection. But when a Guest user creates a quote, don’t show the Rental Car coverage as an option.
- **[Upload and View the Plan Coverage Details of Members for Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_upload_and_view_coverages__of_memebers_using_enrollment_lwc.htm&release=264.0.0&type=5)**  
    Upload group benefits coverage selections of members and view the coverage selections for each member in the user interface by using the Enrollment Census Lightning web component.
- **[Services for Insurance Summer '23](https://help.salesforce.com/s/articleView?id=ind.insurance_services_for_insurance_summer_23.htm&release=264.0.0&type=5)**  
    Explore updates to existing services in Summer '23.
- **[Data Model Updates for Insurance FSC Summer '23](https://help.salesforce.com/s/articleView?id=ind.insurance_data_model_updates_for_insurance_fsc_summer_23.htm&release=264.0.0&type=5)**  
    Explore the new data model object for this release.