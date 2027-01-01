---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 431e929eae778f04608f8d897fb44168d070dabb8cc3b8592a019a5993ad64cc
title: Automatic Vlocity State Transition Component Refresh
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_automatic_vlocity_state_transition_component_refresh_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_automatic_vlocity_state_transition_component_refresh_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7636d5a1ef9ad009a5df1c41a0fb56319b752305dfbd76ce7e6ea3536d6c904e
description: Use a PushTopic to automatically refresh the Vlocity State Transition component when the Status field of a record updates.
products:
  - Insurance
release: "264"
---
# Automatic Vlocity State Transition Component Refresh

Use a PushTopic to automatically refresh the Vlocity State Transition component when the Status field of a record updates.

This task is optional and should only be completed if you use the Vlocity State Transaction component.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note If you do not enable a PushTopic for a State Transition component, you must update the component manually when the status of a record updates.

1. Click the quick access menu (Setup gear icon), and click **Developer Console**.
2. From the Debug menu, select **Open Execute Anonymous Window**.
3. In the Enter Apex Code window, paste in the following Apex code, and replace the object and field names based on which object you want to update.
    
    For example, to enable a PushTopic for the Quote State Transition component, the Apex code would look like this:
    
    ```
    PushTopic pushTopic = new PushTopic();
    pushTopic.Name = 'QuoteStateEvent';
    pushTopic.Query = 'SELECT Id, Status FROM Quote';
    pushTopic.ApiVersion = 51.0;
    pushTopic.NotifyForOperationUpdate = true;
    pushTopic.NotifyForFields = 'Referenced';
    insert pushTopic;
    ```
    
    For the Claim Status State Transition component, it would look like this:
    
    ```
    PushTopic pushTopic = new PushTopic();
    pushTopic.Name = 'ClaimStateEvent';
    pushTopic.Query = 'SELECT Id, Status FROM Claim';
    pushTopic.ApiVersion = 51.0;
    pushTopic.NotifyForOperationUpdate = true;
    pushTopic.NotifyForFields = 'Referenced';
    insert pushTopic;
    ```
4. Click **Execute**.

The State Transition component updates automatically when the status of the record changes.

SEE ALSO

[_Developer Guide_: PushTopic](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pushtopic.htm)