---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae552d4d7316e77e22741954a8f4bd6367e36dfd677c4b97f9d50d40196f6f4a
title: Configure History Tracking Entries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_history_tracking_entries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_history_tracking_entries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bf17fb09330a1b2cecf25b0e40454eaf2d6414cbb340dc821189bda7a6e1a24
description: You can track granular details as the quote, claim, or policy evolves through its lifecycle by writing records to the Vlocity Tracking Entry object. Then you can configure this Tracking Entry object in the story object to return results to the History timeline.
products:
  - Insurance
release: "264"
---
# Configure History Tracking Entries

You can track granular details as the quote, claim, or policy evolves through its lifecycle by writing records to the Vlocity Tracking Entry object. Then you can configure this Tracking Entry object in the story object to return results to the History timeline.

Let's look at an example of how to use the Process Builder to write to the Vlocity Tracking Entry object. We'll see how to configure a Vlocity Tracking Entry record to support multiple locales, and we'll insert a variable into the returned value.

Example: When a participant gets added to a claim, have the History tab on the claim show an item such as **Claim Participant Added: <Claim Participant Name>**. This customized label combines a text string (Claim Participant Added: ) and a variable (\[ClaimParticipant\].Name).

You can customize Tracking Entry labels for Title, Subtitle, and Detail story fields.

1. From Setup, use Quick Find to find and select Custom Labels.
2. Click **New Custom Label** and add a label.
    
    This example shows a label that defines the "Claim Participant Added: " text string.
    
    ![The Custom Labels UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_newcustomlabel.png)
3. In Setup, use Quick Find to find and select Process Builder. Click your process, then click an action within the process.
    
    ![Process Builder example with a Tracking Entry Record action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_processbuilder_claimparticipantadded_action.png)
4. In the record's field values, add your custom label.
    
    - For **Field**, enter Data.
    - For **Type**, enter Formula.
    - For **Value**, enter your custom label formatted as Label.YourCustomLabelName. To combine a custom label with a variable, use a comma delimiter.
        
        Example: "Label.addClaimParticipant" + "," + \[ClaimParticipant\].Name
    
    ![Tracking Entry Record action that uses a custom label in a field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_processbuilder_claimparticipantadded_fieldvalues.png)
    
    This Tracking Entry appears on the History tab as **Claim Participant Added: CP-00000123**.
    
    ![Illustrates a custom label in a Claim History timeline](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_trackingentry.png)