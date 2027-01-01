---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ccbf622ccad4a4d5575f8a325a3dec64fd2ab59713d7c17cdd6a5c9ad94f049
title: Customize Close Case Actions by Record Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cases_customize_close_case_actions_by_record_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cases_customize_close_case_actions_by_record_type.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8615e3d0ccdb9bda8b2ae0a5845dfe909cb0571526f4f91058649df6c95b327e
description: You can now manage different close case layouts for various record types and profiles within Lightning Experience. This update addresses a previous limitation where the standard close case button was restricted to a single layout editor. By creating multiple actions, you provide your service reps the ability to associate close case buttons with different record types and layouts.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Customize Close Case Actions by Record Type

You can now manage different close case layouts for various record types and profiles within Lightning Experience. This update addresses a previous limitation where the standard close case button was restricted to a single layout editor. By creating multiple actions, you provide your service reps the ability to associate close case buttons with different record types and layouts.

**Where:** This change applies to Lightning Experience in Group, Professional, Enterprise, Performance, Unlimited, and Developer Editions.

**How:** To offer close case actions for different record types, create multiple Update Record quick actions for the Case object. In Setup, in the Object Manager search for Case and select **Case**. In Case select **Buttons, Links, and Actions**, and select **New Action**. In the New Action window, in Action Type select **Update a Record**. In Standard Label Type, select **Close Case**. In Name, use the prefix CloseCaseLightning for these actions to ensure that the status field only displays closed picklist values.

![Creating a new close case quick action.\]](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_cases_new_close_case_action.png)

Once created, you can add these specific actions to different case page layouts.

![The newly created close case quick action button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_cases_multiple_close_case_actions.png)

Similar to the standard Close Case action, all close case quick actions appear in the highlights panel.