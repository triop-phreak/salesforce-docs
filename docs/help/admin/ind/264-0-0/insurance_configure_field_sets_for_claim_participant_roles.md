---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4627974c5f61da0a1773061b7a4761be9d74f233e148bd3d746df1260c399e40
title: Configure Field Sets for Claim Participant Roles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_field_sets_for_claim_participant_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_field_sets_for_claim_participant_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ec515a8892f28f9adcd043d555daeac491f23662f7e5ab3e7aaa079e0c4afeb
description: Show claims adjusters exactly the right information for each claim participant, nothing extra. For example, configure separate field sets to show different information for first-party claimants, third-party claimants, and auto body shops.
products:
  - Insurance
release: "264"
---
# Configure Field Sets for Claim Participant Roles

Show claims adjusters exactly the right information for each claim participant, nothing extra. For example, configure separate field sets to show different information for first-party claimants, third-party claimants, and auto body shops.

Users who process claims see the fields from the appropriate field set when they review details about each claim participant. If a claim participant has multiple roles, the Claim Participant card shows unique fields from each role.

1. From Setup, in Object Manager, find and select the **Claim Participant** object. Go to **Field Sets**, and then click **New**.
    
    Create a field set for each claim participant role. For example, create a field set called `FieldsetWitness` with **Account Name**, **Phone**, **Email**, and other key fields for witnesses.
    
    ![Claim Participant field set with fields for the Witness role](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claimparticipant_fieldset.png)
2. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
3. Next to **Insurance Configuration Setup**, click **Manage**.
4. Click **New**.
5. Configure a custom setting that corresponds to each participant role field set.
    
    - For **Name**, enter Role: followed by a Claim Participant role value. For example, enter Role:Witness.
    - For **Setup Value**, enter the name of the field set you created for this role.
        
        ![Insurance Configuration custom setting for the Witness claim participant role](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/customsetting_insconfig_rolewitness.png)