---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1be20ed1d7fbcbc3073bb13970abdd05db9051dd952df345ab23ebe2f9080e1
title: Provide Assessments to Analyze a Patient's Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/provide_assessments_to_analyze_patient_s_health.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.provide_assessments_to_analyze_patient_s_health.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5063169a8c8bebd71a93b715a2b283a3b3f0fdbfc99854d57bd905c43d7e689
description: Health Cloud Assessments use the power of Discovery Framework and Omnistudio to build more complex questionnaire paths. You can complete assessments in two different formats. A healthcare professional administers assessments such as screeners or questionnaires over the phone or in person. Send an email notification to a patient with a link to access assessments as a guest user on an Experience Cloud site.
products:
  - Health
release: "264"
---
# Provide Assessments to Analyze a Patient's Health

Health Cloud Assessments use the power of Discovery Framework and Omnistudio to build more complex questionnaire paths. You can complete assessments in two different formats. A healthcare professional administers assessments such as screeners or questionnaires over the phone or in person. Send an email notification to a patient with a link to access assessments as a guest user on an Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions with Health Cloud</td></tr></tbody></table>

- **[Get Your Org Ready to Use Assessments](https://help.salesforce.com/s/articleView?id=ind.enable_discovery_framework_for_assessments.htm&release=264.0.0&type=5)**  
    To enable Assessments, you must enable Discovery Framework and update sharing settings.
- **[Deploy Sample Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_samples_overview.htm&release=264.0.0&type=5)**  
    Start or expand your library of assessments with prebuilt samples for healthcare. The samples illustrate common, standard healthcare interactions. If you’re new to assessments, the samples orient you to the typical configuration and use of assessments in a healthcare setting.
- **[Create an Assessment with Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.create_an_assessment_with_discovery_framework.htm&release=264.0.0&type=5)**  
    Create an assessment form using the OmniScript designer in the OmniStudio app. The Assessment component shows assessments that you create using the Discovery Framework.
- **[Prefill Health Cloud Assessment Questions with Previously Submitted Responses](https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_prefill.htm&release=264.0.0&type=5)**  
    Save the effort of entering or requesting the same information multiple times. Improve patient interactions by verifying auto-populated data from previous assessment responses and focusing more energy on the patient’s current concerns.
- **[Give Users Access to Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_assessments_create_an_assessments_permission_set.htm&release=264.0.0&type=5)**  
    Create a permission set that enables users to view and complete an assessment.
- **[Add the Assessment Component to Record and App Home Pages](https://help.salesforce.com/s/articleView?id=ind.add_assessment_component_to_patient_page.htm&release=264.0.0&type=5)**  
    To give care coordinators like intake and behavioral health specialists quick access to assessments, add the Assessment component to pages. Record pages show assessments related to a particular patient, and app home pages show assessments for all of a user’s assigned patients.
- **[Set Up Assessments for an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.hc_assessment_set_up_an_experience_cloud_site.htm&release=264.0.0&type=5)**  
    Add the assessment component to an Experience Cloud site.
- **[Update an Existing Assessment for Patients to Complete on an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.hc_assessment_create_or_update_for_experience_cloud.htm&release=264.0.0&type=5)**  
    A Discovery Framework assessment created before Summer ‘23 is missing a remote action that is needed for it to work on an Experience Cloud site. Edit the existing Omniscripts you want to use on an Experience Cloud site to include a remote action and key value pair to set the usage type.
- **[Give External Users Access to Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_assessments_guest_users_access.htm&release=264.0.0&type=5)**  
    To show external users on an Experience Cloud site the assessments assigned to them, create the necessary profile, permissions, and object access. When patients complete assessments at their convenience, healthcare practitioners can focus on providing care and minimize the time spent on gathering information.
- **[Set Up Score Evaluation](https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_score_evaluation.htm&release=264.0.0&type=5)**  
    Configure score evaluation for assessments so that users have quantifiable data to support their understanding of a person’s responses. Add the Response Value Score field to the Assessment Question Response page. Then, set up a score evaluation tool and configure the Get Assessment Response Score flow to meet your unique business requirements.
- **[Set Up Assessment Score Tracking and Analysis](https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_score_tracking_overview.htm&release=264.0.0&type=5)**  
    Evaluating and monitoring assessment scores with the Assessment History and Assessment Questions components helps users analyze important changes over time. With data to support their understanding of a person’s performance and progress, users can confidently make decisions, plan timely interventions, and eventually improve outcomes.
- **[Configure Autosave for Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_configure_autosave.htm&release=264.0.0&type=5)**  
    Enable autosave for assessments so that users can administer assessments without worrying about data loss. As users enter assessment responses, the assessment is automatically saved every few seconds.
- **[Set Up Unified Search Experience for Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_set_up_unified_search.htm&release=264.0.0&type=5)**  
    To enable users to find both Discovery Framework-based internal assessments and external assessments from a single search bar, set up Unified Search Experience. Users can find Unified Search Experience in the Assessment Finder tab of the Assessment component.
- **[Enable Historical Access for Internal Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_historical_access_internal_assmt.htm&release=264.0.0&type=5)**  
    To enable users to open completed Discovery Framework-based internal assessments and view historical responses within their original context, enable Version-Aware Historical View for Internal Assessments. This view helps users gain a better understanding of a patient’s health journey by accessing completed assessments, regardless of their current version.