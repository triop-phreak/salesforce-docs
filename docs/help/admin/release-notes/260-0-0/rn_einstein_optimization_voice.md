---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11a0fb1cbbe7fc270b93e78c4b085de6ca128ed3fb989037ff813904569afb8e
title: "Agent Optimization: Voice Session Playback and Dashboard Enhancements"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_optimization_voice.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_optimization_voice.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7593d4d0399c36d8ba6c5989ada7830f6610038b3a9085d013b15f652764eca
description: Get deeper insights into your customer interactions with integrated voice playback and enhanced dashboard filtering. You can now drill down into voice recordings, toggle between processed and unprocessed session data, and export transcripts for offline analysis.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Agent Optimization: Voice Session Playback and Dashboard Enhancements

Get deeper insights into your customer interactions with integrated voice playback and enhanced dashboard filtering. You can now drill down into voice recordings, toggle between processed and unprocessed session data, and export transcripts for offline analysis.

- **Integrated Voice Playback:** Drill into any voice session and listen to the recording using the integrated player directly from the Sessions page.
    
    ![Voice Session Log showing the conversation transcript and integrated audio player](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_260_einstein_optimization_voice.png)
- **Filtering Sessions According to Modality:** Use the new filter to filter your sessions according to modality type: Voice, Chat, All Modalities.
- **Processed and Unprocessed Sessions:** The Sessions & Intents page is now organized into two distinct views. Processed Sessions contain interactions enriched with insight data, while Unprocessed Sessions provide access to raw data from active or recently closed interactions.
    
    ![Sessions and Intents page showing Processed Sessions and Unprocessed Sessions tabs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_260_einstein_optimization_processed_dasboard.png)
- **Session Timeframe Range:** View and filter sessions from the Last 24 hours.
- **Transcript Export:** Download single or multiple session transcripts (up to 100) as CSV.
- **Deeper Session Insights:** Track performance via duration metrics in the Sessions & Intents tab. Chat logs now display a total session duration at the top and specific duration calculations for every agent response.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)
    
    Note Duration metrics currently support Chat only; Voice support is coming soon.
- **Shorter Intent Pipeline:** A streamlined intent-triggering pipeline produces insights faster than before.

**Where:** These changes apply to Lightning Experience in Enterprise and Unlimited editions with the Einstein for Sales, Einstein for Platform, or Einstein for Service add-on.

**When:** These features are available starting January 2026.

**Why:** These enhancements provide comprehensive support for both voice and chat sessions, granting immediate access to raw session data and improved UI tools for filtering, analyzing, and exporting interaction metrics.

**Who:** To access Agent Optimization, users need the Access Agentforce Optimization and Data Cloud User permission sets.

**How:** Navigate to the Agent Optimization dashboard and select the Sessions and Intents page. Use the modality and processing filters to refine your view. Click into any session to view its data and play back audio for voice-based interactions.

SEE ALSO | _Salesforce Help_: [About Agent Optimization](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_about.htm&language=en_US), [Set Up Agent Optimization](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_setup.htm&language=en_US), [Use Agent Optimization](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_use.htm&language=en_US)