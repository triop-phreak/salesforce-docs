---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bbf6b7071bd3c98ccc8a3cd425308b3a30350db3ec7da0ba970a42e8fd51ee4
title: Medication Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_medication_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_medication_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a398dacceb3ae83bdd70789e97334b182d1c756cbf5e65b026615728ea0c5b5
description: A patient’s medication list can include many prescription medicines and non-prescription medications from different sources. Medication Review helps providers and care coordinators optimize, review, and efficiently manage the patient’s medication list.
products:
  - Health
release: "264"
---
# Medication Review

A patient’s medication list can include many prescription medicines and non-prescription medications from different sources. Medication Review helps providers and care coordinators optimize, review, and efficiently manage the patient’s medication list.

- **[Supporting Medication Review](https://help.salesforce.com/s/articleView?id=ind.admin_medication_review_overview.htm&release=264.0.0&type=5)**  
    Health Cloud offers Medication Review as a Lightning component that you can configure on Person Account record pages for your clinicians to use. When you use it with the built-in flow that’s integrated with RxNorm, this component makes it easier for your clinicians to record medication-related information, with fewer errors.
- **[Objects Used in Medication Review](https://help.salesforce.com/s/articleView?id=ind.admin_medication_review_data_model.htm&release=264.0.0&type=5)**  
    Medication Review uses objects from the Health Cloud Clinical data model to store medication-related information. The Clinical data model must be enabled for your org if you want to use Medication Review.
- **[Enable Medication Review and Assign Permissions to Users](https://help.salesforce.com/s/articleView?id=ind.admin_medication_review_enable.htm&release=264.0.0&type=5)**  
    Before your clinicians can start using Medication Review, you must enable the features and assign the required permissions to your users.
- **[Configure Patient Medication Manager for Medication Review](https://help.salesforce.com/s/articleView?id=ind.admin_medication_review_config.htm&release=264.0.0&type=5)**  
    Add the Patient Medication Manager Lightning component to person account record pages so that your clinicians can start using Medication Review. You can choose which fields appear in the component. You can also select a custom flow for adding medications instead of the default Add Patient Medication flow.
- **[Configure the Add Basic Medication Details Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_medication_management_basic_medication_flow.htm&release=264.0.0&type=5)**  
    Help your clinicians to add medications more quickly by using the built-in Add Basic Medication Details flow instead of the Add Patient Medication flow. Depending on your business needs, you can use this time-saving flow and associate it with the Patient Medication Manager lightning component.
- **[Create a Custom Flow to Add Medications](https://help.salesforce.com/s/articleView?id=ind.admin_medication_review_custom_flow.htm&release=264.0.0&type=5)**  
    Provide additional flexibility for your clinicians to add medications by using a custom flow instead of the built-in Add Patient Medication or Add Basic Medication Details flow. Depending on your business needs, you can set up a custom flow and associate it with the Patient Medication Manager Lightning component.
- **[Use Medication Review](https://help.salesforce.com/s/articleView?id=ind.medication_review.htm&release=264.0.0&type=5)**  
    Medication-related errors affect millions of people around the world every year, resulting in undesirable health outcomes and increased costs to both patients and payers. As a clinician, Medication Review can help you reduce these medication-related errors by providing you with the tools you need to efficiently manage your patient’s medications.

#### See Also

- [Salesforce Help: Medication Review](https://help.salesforce.com/s/articleView?id=ind.medication_review.htm&type=5&language=en_US)
- [Salesforce Help: Medication Management](https://help.salesforce.com/s/articleView?id=ind.medication_management.htm&type=5&language=en_US)
- [Health Cloud Developer Guide: Medication Management Data Model](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_medication_review_data_model.htm)