---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba61b251466a2a534321a3eec79b707a4842f672ec4f0d6a3dfab5c79536a010
title: Supporting Medication Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_medication_review_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_medication_review_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b4f1dd6c6ede27b0f2150dbe4c2af65b980eac455c065a5181447df941761aa
description: Health Cloud offers Medication Review as a Lightning component that you can configure on Person Account record pages for your clinicians to use. When you use it with the built-in flow that’s integrated with RxNorm, this component makes it easier for your clinicians to record medication-related information, with fewer errors.
products:
  - Health
release: "264"
---
# Supporting Medication Review

Health Cloud offers Medication Review as a Lightning component that you can configure on Person Account record pages for your clinicians to use. When you use it with the built-in flow that’s integrated with RxNorm, this component makes it easier for your clinicians to record medication-related information, with fewer errors.

## Patient Medication Manager

![A screenshot of the Patient Medication Manager component with a list of medications, and one medication selected for detailed view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/mm_comp.png)

The Patient Medication Manager Lightning component gives your clinicians a comprehensive list view of a patient's medications. This list view makes it easier for a trained eye to spot conflicting medications, which helps to reduce medication-related errors. Your clinicians can select a medication from this list to view details. Viewing the data in a single list view enables your clinicians to quickly review and update medications without navigating multiple records and objects.

## RxNorm Integration

![A screenshot of the Add Medication flow with 8 search results for Metformin.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/mm_flow_results.png)

The Add Patient Medication flow in the Patient Medication Manager Lightning component is integrated with [RxNorm](https://help.salesforce.com/s/articleView?id=ind.admin_medication_review_terms_of_use.htm&release=264.0.0&type=5 "Health Cloud Medication Management and Medication Review are not intended for use by, and should not be used by, organizations: (i) located in; or (ii) otherwise engaged in the provision of medical, healthcare, disease treatment or management, health benefits, research or similar services within jurisdictions other than the United States, Australia, Canada, and the United Kingdom (excluding Northern Ireland).") to bring in standardized medication data from the U.S. National Library of Medicine. Your clinician just has to search for a medication based on its name or ingredients, select a medication from the results, and then enter the patient-specific prescription. Our flow takes care of everything else behind the scenes, like creating different types of records and saving medication-specific details from RxNorm. This flow reduces the amount of information a clinician has to manually enter, thus reducing medication issues caused by typing errors.

Your clinicians can also use the Add Basic Medication Details flow, which is a simplified version of the Add Patient Medication flow, to quickly add multiple medications to your patients. With this single-step flow, your users can simply select a branded or generic medication and add it to a patient. There's no urgency to update the medication details right away, as they can check back later to add the remaining information.