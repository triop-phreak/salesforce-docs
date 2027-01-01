---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc72ff938cdd716032275ba4903f50cabeb4da2537bc36c4d728510a5404f2a7
title: Configure Insurance History with Claim History LWC DataPack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_insurance_history_with_claim_history_lwc_datapack_620180.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_insurance_history_with_claim_history_lwc_datapack_620180.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96dd9d4d0f4eb1cbcf48aa9a846ce97bb0120ab3f300e268882464d1dc9d11f7
description: You can configure the Insurance History Lightning web component to create a cohesive view of all things happening with a claim. A DataPack included with your org gets you started. It has story object configuration that brings essential content into a Claim History tab out of the box.
products:
  - Insurance
release: "264"
---
# Configure Insurance History with Claim History LWC DataPack

You can configure the Insurance History Lightning web component to create a cohesive view of all things happening with a claim. A DataPack included with your org gets you started. It has story object configuration that brings essential content into a Claim History tab out of the box.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

You can use the Insurance History LWC for other objects in a Salesforce managed package extension, including policies and quotes. For details, see [Configure History Timelines with Insurance History LWC](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_history_timelines_with_insurance_history_lwc.htm&release=264.0.0&type=5 "You can configure the Insurance History Lightning web component (LWC) to display a timeline of quote, claim, or policy activity in a single, chronological feed that's easy to scan and drill into. See essential activity at a glance and expand content like notes and emails to dive into more detail.").

- **[Download and Import DataPack for Claim History](https://help.salesforce.com/s/articleView?id=ind.insurance_download_and_import_datapack_for_claim_history_620207.htm&release=264.0.0&type=5)**  
    Install a DataPack that brings essential content into a Claim History tab out of the box.
- **[Configure Story Object Settings for Claim History](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_story_object_settings_for_claim_history_620255.htm&release=264.0.0&type=5)**  
    Before you use Claim History, configure story object settings. Make sure each setting uses the correct **Parent Object Name** (Claim) and **Story Object Lookup Field** (vlocity\_ins\_fsc\_\_ClaimId\_\_c).
- **[Review How Story Object Settings Map to Insurance History](https://help.salesforce.com/s/articleView?id=ind.insurance_review_how_story_object_settings_map_to_insurance_history_620295.htm&release=264.0.0&type=5)**  
    The `DP_CUSTOM_InsStoryObjectConfiguration` DataPack includes story object settings that map to different Claim History types.
- **[Bring Notes into Claim History Timelines](https://help.salesforce.com/s/articleView?id=ind.insurance_notes_claim_history_timelines.htm&release=264.0.0&type=5)**  
    Add and deploy an Apex class called GetContentNoteAsStory for use with the Claim\_ContentNote story object configuration setting.
- **[Add the History Tab to Claim Records](https://help.salesforce.com/s/articleView?id=ind.insurance_add_the_history_tab_to_claim_records_620367.htm&release=264.0.0&type=5)**  
    Add the History tab to records to make it available to users.