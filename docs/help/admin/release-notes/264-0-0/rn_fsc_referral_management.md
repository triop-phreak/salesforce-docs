---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df342d5386fdf069b498af654846c683fcb261fc7f387cb558bf6056a3bd95ee
title: Intelligent Referral Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fsc_referral_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_referral_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1b237c43819bb2e0746dc4d5aedd1c09e4eb394310ff530f5446f8ba35ba6eb
description: Configure display layouts to consolidate key referral details directly on the record page. Map referral fields to preserve data across converted records, and enable lead conversion alongside accounts and opportunities. Automatically fill referral details to speed up submission and reduce entry errors. Customize how referrals are routed across your organization by selecting an assignment rule engine and setting up assignment rules. Show customized confirmation messages following a referral submission to improve communication clarity and drive user engagement.
products:
  - Cross Cloud
release: "264"
---
# Intelligent Referral Management

Configure display layouts to consolidate key referral details directly on the record page. Map referral fields to preserve data across converted records, and enable lead conversion alongside accounts and opportunities. Automatically fill referral details to speed up submission and reduce entry errors. Customize how referrals are routed across your organization by selecting an assignment rule engine and setting up assignment rules. Show customized confirmation messages following a referral submission to improve communication clarity and drive user engagement.

- **[Review Key Client Context at a Glance on Referral Records](https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_referral_management_configure_display_layout.htm&release=264.0.0&type=5)**  
    Design display layouts so that referral receivers, such as product specialists, get the context they need for a handoff at a glance. Configure fields from Referral, Party Profile, and Account objects to present relevant information in one place without opening related records. Create multiple display layouts to match different business requirements, while keeping a single active layout to control what referral specialists see.
- **[Convert Referrals into Opportunities, Accounts, Contacts, or Leads](https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_referral_management_convert_referrals.htm&release=264.0.0&type=5)**  
    Retain referral context across converted records by carrying essential client and prospect details forward automatically. Map standard and custom fields of the Referral object to target records during intake configuration so that relationship history transfers to the converted records. Eliminating manual data re-entry equips downstream specialists for immediate, informed client outreach.
- **[Support Early-Stage Prospecting by Converting to Leads](https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_referral_management_lead_conversion.htm&release=264.0.0&type=5)**  
    Referral specialists can convert referrals to leads, in addition to accounts and opportunities. Turn on the org preference to include Lead in referral conversion so specialists can route new-to-bank referrals directly into your existing lead qualification workflows. Previously, specialists converted referrals only to accounts or opportunities.
- **[Route Referrals to Specialists with Referral Assignment Engines](https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_referral_management_assignment.htm&release=264.0.0&type=5)**  
    Increase conversion rates and reduce client handoff friction by creating referral assignment rules tailored to your organization’s operational needs. Use Key‐Value‐Based Assignment for direct field‐level matching, or choose Expression Set‐Based Assignment to evaluate multiple conditions. Switch engines as your business scales without losing existing rules.
- **[Customize Success Screens for Referral Submissions](https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_referral_management_success_screen.htm&release=264.0.0&type=5)**  
    Configure dynamic rules to show tailored referral confirmation messages based on conditions you define, communicating clearly with users, improving engagement, and building trust. If no matching rules apply, a successful referral submission displays the default confirmation message.
- **[Speed Up Referral Submissions with Auto-Filled Referrer Fields](https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_referral_management_update_referrer_details.htm&release=264.0.0&type=5)**  
    Reduce intake errors by automatically populating referrer details on intake forms. When you turn on Auto-Populate Referrer Details, intake forms automatically populate the referrer’s name, email address, and phone number from the submitter’s user record. By default, Auto-Populate Referrer Details is turned off, so referrer fields remain blank until users enter the details manually.
- **[New Connect REST APIs in Referral Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_referral_management_connect_apis.htm&release=264.0.0&type=5)**  
    Use the referral management card layout endpoints to design how referral information appears on the referral record page. A card layout groups fields into cards and sections, configures the receiver record page, and a form configuration configures the referral intake form. Save the context definition and the expression set that referral assignment rules use.