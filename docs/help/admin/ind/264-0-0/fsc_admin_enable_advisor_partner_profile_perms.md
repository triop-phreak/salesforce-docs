---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9292a48ca192f71d2cb3384bc8a289ab5a2b5dae6aa50651ac7b1f44626ba2e5
title: Enable Advisor Partner Community Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_enable_advisor_partner_profile_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_advisor_partner_profile_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b0df236ca6e21b49584653a8e34fae2248203a722fcabecdcce3eed3a0ec615
description: Enable required permissions and field-level security settings for the Advisor Partner Community User profile so independent advisors can access Financial Services Cloud features.
products:
  - Financial Services
release: "264"
---
# Enable Advisor Partner Community Permissions

Enable required permissions and field-level security settings for the Advisor Partner Community User profile so independent advisors can access Financial Services Cloud features.

Financial Services Cloud provides an Advisor Partner Community permission set. Make sure to assign both the Advisor Partner Community User profile and the Advisor Partner Community permission set to your independent advisors.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Community user profiles are used in Experience Cloud sites.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip To access permission sets, from Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**. Later, when you’re ready to assign the permission set to your advisor partners, select **Manage Assignments**.

You can edit the Advisor Partner Community User profile because you created it. You can’t edit the Advisor Partner Community permission set. If you want to add permissions to the Advisor Partner Community permission set, create another permission set for the extra permissions. Keeping them separate helps ensure that future upgrades to the Advisor Partner Community permission set don’t affect your additions.

1. From Setup, enter Profiles in Quick Find, then select **Profiles**.
2. Click **Advisor Partner Community User** or **Advisor Partner Community Login User**.
3. Enable these permissions.
    
    - Import Leads
    - Manage Leads
    - Transfer Cases
    - Transfer Leads
4. Save your changes.
5. Set field permissions for the Type field in the Task object. Depending on which interface you’re using, do one of the following:
    
    - Permission sets or enhanced profile user interface—In Find Settings..., enter Task and select **Tasks** from the list. Edit the task and enable Read and Edit for the Type field.
    - Original profile user interface—In the Field-Level Security section, select **View** next to Task. Edit the task and enable Read and Edit for the Type field.
6. Verify the record type settings for these objects.
    
    - Events include and default to Advisor Event
    - Leads include General and Retirement Planning and defaults to Retirement Planning
    - Opportunities include General, Retirement Planning, and Opportunity (Wallet Share) and defaults to Opportunity (Wallet Share)
    - Tasks include and defaults to Advisor Task