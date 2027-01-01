---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcdbb95f42d6cbd92f3e81826959c8a597228cdce330b9a62fa25723c73c8e23
title: Configure Enablement Coaching Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_enablement_coaching_configure_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_configure_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a29e695db10e4045a47c9cbf7d0fa7bba6a920783c1eb910f6847d614616a99a
description: Configure org-level participant labels and Omni Process mapping, then configure coach and coachee profiles. Coach profile settings control who the coach can add to a coaching, while coachee profile settings control the event lifecycle and validations.
products:
  - Life Sciences
release: "264"
---
# Configure Enablement Coaching Settings

Configure org-level participant labels and Omni Process mapping, then configure coach and coachee profiles. Coach profile settings control who the coach can add to a coaching, while coachee profile settings control the event lifecycle and validations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Add Omni Process Type

Add the Omni Process type and subtype values used by Enablement Coaching evaluations.

1. From Setup, select **Object Manager**.
2. In the Quick Find box, enter Omni Process, and then select **Omni Process**.
3. Select **Fields & Relationships**.
4. Search for and select **Type**.
5. In the Type Picklist Values section, click **New**.
6. Add a picklist value, such as EnablementCoaching.
7. Save your changes.
8. Select **Fields & Relationships**.
9. Search for and select **Sub Type**.
10. In the Sub Type Picklist Values section, click **New**.
11. Add a picklist value.
12. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Type value is stored in OmniProcess records and must match the org-level mapping and the type used for the coaching OmniScript.

## Configure Role Mapping Settings

Map the coach and coachee roles for Enablement Coaching.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Enablement Coaching** and then select **Role Mapping Settings**.
3. For Coach, select a persona for the coach's role.
4. For Coachee, select a persona for the coachee's role.
5. For OmniProcess Type, enter the name of the Omni Process type associated with the enablement coaching. This is the Omni Process Type picklist value you created earlier.
6. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Use Translation Workbench to translate configured labels. Changing the mapping doesn't change existing coaching events.

## Configure Coach User Profile Settings

Control which user profiles coaches can select as coachees, including profiles eligible for peer coaching.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Enablement Coaching** and then select **Coach User Profile Settings**.
3. For Apply Settings To, select whether you want to apply the settings to all the profiles in your org or to a specific profile.
    - To apply the settings to all the profiles in your org, select **SOrg Default**.
    - To apply the settings to a specific profile in your org, select **Profile**.
4. In the Profiles Eligible for Coachee Role section, select all the profiles of users who can be added as coachees in an enablement coaching event.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note If you don't select any profiles, a coach can't add any coachees to enablement coaching events.
5. To allow peer coaching, follow these steps.
    1. For Apply Settings To, select **Profile**, and then select a coach's user profile.
    2. In the Profiles Eligible for Coachee Role section, select a coach's user profile.
6. Save your changes.

## Configure Coachee Settings

Configure coachee engagement, evaluation score visibility, hierarchy limits, and overlapping programs in Enablement Coaching.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Enablement Coaching** and then select **Coachee Settings**.
3. For Apply Settings To, select whether you want to apply the settings to all the profiles in your org or to a specific profile.
    - To apply the settings to all the profiles in your org, select **SOrg Default**.
    - To apply the settings to a specific profile in your org, select **Profile**.
4. Configure Coachee Engagement settings.
    1. To enable self evaluation in the Enablement Coaching workflow, select **Allow coachees to perform self evaluation**.
    2. To enable Acknowledgement in the Enablement Coaching workflow, select **Allow coachees to acknowledge the enablement coaching outcomes**.
5. Configure Evaluation Score Visibility settings.
    
    1. To display the total score of the current evaluation in the enablement coaching page, select Show coachees' current evaluation score.
    2. To enable the Show previous evaluation score toggle in the enablement coaching page, select **Show coachees' previous evaluation score**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note When both these settings are selected, the previous total score is shown alongside the current total score.
6. Configure Rules and Validations
    1. To restrict coaches from adding subordinate coaches beyond a specific number of reporting levels, select **Limit coachee selection by hierarchy levels**. Hierarchy validation relies on the Manager field on the User object.
    2. For Hierarchy Limit, select the number of reporting levels.
    3. To prevent coachees from being included in more than one active coaching program simultaneously, select **Prevent overlapping coachings**. Overlap validation checks active, accessible events with overlapping planned dates (excluding any marked as Completed or Cancelled).
7. Save your changes.