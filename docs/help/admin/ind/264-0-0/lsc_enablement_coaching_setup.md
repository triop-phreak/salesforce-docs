---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85ed1c6a58b003284869b58250c4b7fd4ede7db8d19797ec1763edbf0bccc299
title: Enablement Coaching
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_enablement_coaching_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f34ec0d0f6ed1ced76a722bad26e57c5df10ea9d328db2b8f4d137e9433e937a
description: Enablement Coaching helps plan coaching activities, evaluate field employees consistently, and document feedback and development plans. Managers, designated peers, and other authorized evaluators can coach employees without associating an event with a visit.
products:
  - Life Sciences
release: "264"
---
# Enablement Coaching

Enablement Coaching helps plan coaching activities, evaluate field employees consistently, and document feedback and development plans. Managers, designated peers, and other authorized evaluators can coach employees without associating an event with a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Each Enablement Coaching event relates to one coach, one coachee, and one active assessment definition. The assessment definition supplies the categories, score questions, answer choices, and scoring weights used for the event.

- **[Enablement Coaching Roles](https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_roles.htm&release=264.0.0&type=5)**  
    Understand how coaches, coachees, and business admins participate in Enablement Coaching events.
- **[Considerations for Enablement Coaching](https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_considerations.htm&release=264.0.0&type=5)**  
    Before you set up and use Enablement Coaching, review these feature considerations and limitations.
- **[Enablement Coaching Lifecycle](https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_lifecycle.htm&release=264.0.0&type=5)**  
    Coachee's profile settings determine the lifecycle of an enablement coaching event, even when the logged-in user is a coach. Status changes control record sharing, response visibility, edit access, and when an evaluation becomes read-only.
- **[Get Your Org Ready for Enablement Coaching](https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_get_your_org_ready.htm&release=264.0.0&type=5)**  
    Before you configure Enablement Coaching, make sure that you have the required user profiles, licenses, and permission sets.
- **[Configure Access to Enablement Coaching](https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_configure_access.htm&release=264.0.0&type=5)**  
    Provide business admins, coaches, and coachees with the role-specific access required to participate in enablement coaching events. Create coach access from the standard field sales representative permission set so that only designated users can create and manage coaching events.
- **[Configure Enablement Coaching Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_configure_settings.htm&release=264.0.0&type=5)**  
    Configure org-level participant labels and Omni Process mapping, then configure coach and coachee profiles. Coach profile settings control who the coach can add to a coaching, while coachee profile settings control the event lifecycle and validations.
- **[Add Enablement Coaching to Calendar](https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_add_to_calendar.htm&release=264.0.0&type=5)**  
    Show Enablement Coaching events with other field activities in Calendar.
- **[Create an Enablement Coaching Assessment](https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_create_an_assessment.htm&release=264.0.0&type=5)**  
    Create a reusable, score-based assessment with Discovery Framework and OmniStudio. Activate the assessment questions, OmniScript, and Assessment Definition before coaches can create events.
- **[Configure Workflow for Enablement Coaching](https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_configure_workflow.htm&release=264.0.0&type=5)**  
    Configure Workflow actions and paths to control the Enablement Coaching lifecycle. Include the separate active path without conditions that mobile record creation requires.
- **[Configure the Enablement Coaching Record Page](https://help.salesforce.com/s/articleView?id=ind.lsc_configure_enablement_coaching_record_page.htm&release=264.0.0&type=5)**  
    Add the offline assessment component to the Enablement Coaching record page so that coaches and coachees can enter or review evaluations. Configure tabs and fields that support scheduling, development plans, and workflow status.
- **[Configure Enablement Coaching for Offline Use](https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_offline_use_configuration.htm&release=264.0.0&type=5)**  
    Verify the object metadata cache configuration entries that synchronize workflow metadata, user data, coaching records, assessments, OmniScript sessions, and attachments.
- **[Mobile App Configuration for Enablement Coaching](https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_mobile_app_configuration.htm&release=264.0.0&type=5)**  
    Generate a metadata cache to package the object schema configuration that the Life Sciences Cloud mobile app uses for online and offline access. This configuration defines how the mobile app fetches and stores the necessary metadata when a network connection is unavailable to provide a seamless experience whether users are online and offline.
- **[Create and Plan an Enablement Coaching Event](https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_create_and_plan_event.htm&release=264.0.0&type=5)**  
    Schedule a coaching evaluation, select its assessment, assign one coachee, and optionally relate visits. The coach and assessment definition become read-only after creation, and the coachee becomes read-only after assignment.
- **[Complete and Share a Coach Evaluation](https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_complete_and_share_coach_evaluation.htm&release=264.0.0&type=5)**  
    Start the coaching workflow, record scores and response text, save drafts, and share final feedback. The applicable actions depend on the coachee's Self-Evaluation and Acknowledgement settings.
- **[Complete a Self-Evaluation](https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_complete_self_evaluation.htm&release=264.0.0&type=5)**  
    Record your perspective without seeing the coach's current evaluation. Save drafts as you work, then submit the self-evaluation to make it read-only and available to the coach.
- **[Review and Acknowledge Coaching Feedback](https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_review_and_acknowledge_coaching_feedback.htm&release=264.0.0&type=5)**  
    Review the coach's completed scores and comments after the evaluation reaches its lock point. When acknowledgement is enabled, you must review and acknowledge the feedback.
- **[Finalize or Cancel an Enablement Coaching Event](https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_finalize_or_cancel_event.htm&release=264.0.0&type=5)**  
    As a coach, you can complete an acknowledged event or cancel an event. Finalizing the evaluation completes the lifecycle, while cancellation preserves a read-only record before the evaluation lock point.