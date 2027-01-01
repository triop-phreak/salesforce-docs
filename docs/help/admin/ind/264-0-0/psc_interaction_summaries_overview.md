---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e72d1b997e8aea5b9e1990e1b3f354714efde0d1bf48a14854cf8d9cb9ea0c4
title: Configure and Use Interaction Summaries in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_interaction_summaries_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_interaction_summaries_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9435237d10f12e23fd7a5565aaf5acd832be7d8f5c5e77dd21f29656c41029a
description: Give caseworkers, case managers, and other users the ability to capture and manage interaction notes by using interaction summaries. Users can create interaction notes on cases, care plans, benefits, goals, complaints, referrals, and accounts.
products:
  - Public Sector
release: "264"
---
# Configure and Use Interaction Summaries in Public Sector

Give caseworkers, case managers, and other users the ability to capture and manage interaction notes by using interaction summaries. Users can create interaction notes on cases, care plans, benefits, goals, complaints, referrals, and accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Interaction summaries in Public Sector provide a single guided flow that enables users to take detailed notes of meetings and conversations with constituents or case participants. The flow provides rich text formatting and a large note-taking canvas that make it easy to effectively capture information, add action items or next steps, list attendees, attach relevant files, and share the notes with other users. They can also categorize notes with interest tags so that it’s easy to search for and filter summaries to find notes from previous interactions.

The interaction notes guided flow to create and edit interaction notes uses these two Omniscripts: AdvancedNotes/AddNote and AdvancedNotes/InterestTag. The flows are activated and work out of the box. If desired, clone and customize them as per your requirements.

Set up interaction summaries for users to create and edit notes, and to publish them. You can also set up an approval process for users to review and approve their interaction notes before they publish them. A published note locks the related interaction summary and prevents further edits. Say, for example, that a caseworker writes an interaction note of a conversation with a client. The caseworker can publish the note to preserve the integrity of the interaction summary so that the note can be used as a witness statement or as evidence in a legal investigation.

- **[Set Up Interaction Summaries](https://help.salesforce.com/s/articleView?id=ind.psc_interaction_summaries.htm&release=264.0.0&type=5)**  
    Enable interaction summaries and enhanced notes interface. Add the Interaction Summaries component to the Lightning record page of relevant objects, such as Case. Then, give users access to interaction summaries, enable interest tags, and configure field-level security on the Interaction Notes Published field so that users can publish the notes.
- **[Create Interest Tags](https://help.salesforce.com/s/articleView?id=ind.psc_create_interest_tags.htm&release=264.0.0&type=5)**  
    To relate interest tags to notes, create tag categories, and then create interest tags in those categories.
- **[Capture Interaction Notes](https://help.salesforce.com/s/articleView?id=ind.psc_capture_interaction_notes.htm&release=264.0.0&type=5)**  
    Take meeting notes; record attendees, the interaction date and time, and other details; add tags; upload documents; and share notes with other users by using a single guided flow.
- **[Publish Interaction Notes](https://help.salesforce.com/s/articleView?id=ind.psc_publish_interaction_notes.htm&release=264.0.0&type=5)**  
    Publish notes in interaction summaries to prevent further edits. For example, publish an interaction note to protect the integrity of your official documentation of a key witness interview. The note can then serve as evidence in an investigation.

#### See Also

- [Interaction Summaries](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_interaction_summaries.htm)