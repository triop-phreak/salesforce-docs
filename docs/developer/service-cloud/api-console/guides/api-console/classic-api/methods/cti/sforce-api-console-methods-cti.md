---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2dfe97a8619905bf4e0fe9c546f60998da188789c0c7d6a071aaa2eacbf8f5a1
title: Methods for Computer-Telephony Integration (CTI)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/cti/sforce-api-console-methods-cti.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-cti.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be9ebd72a345db4d55f54f5e0185771243944fa1b11a4e0c1ba3a4c4255ef11b
products:
  - Service Cloud
---

# Methods for Computer-Telephony Integration (CTI)

Salesforce Call Center seamlessly integrates Salesforce with Computer-Telephony Integration systems. Developers create a CTI system with and console users access telephony features through a softphone, which is a call-control tool that appears in the footer of a console.

-   **[fireOnCallBegin()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-fireoncallbegin.md)**  


    Fires an event that notifies a call has begun. Use to get information or send information between an interaction log and a custom console component. This method is only available in API version 31.0 or later.

-   **[fireOnCallEnd()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-fireoncallend.md)**  


    Fires an event that notifies a call has ended. Use to get information or send information between an interaction log and a custom console component. This method executes when fireOnCallBegin() is called first. This method is only available in API version 31.0 or later.

-   **[fireOnCallLogSaved()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-fireoncalllogsaved.md)**  


    Calls the `eventHandler` function registered with [onCallLogSaved()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-oncalllogsaved.md). Use to get information or send information between an interaction log and a custom console component.. This method is only available in API version 31.0 or later.

-   **[getCallAttachedData()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getcallattacheddata.md)**  


    Returns the attached data of a call represented by the call object ID or null if there isn’t an active call. The data is returned in JSON format. This method is for computer-telephony integration (CTI); it’s only available in API version 24.0 or later.

-   **[getCallObjectIds()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getcallobjectids.md)**  


    Returns any active call object IDs in the order in which they arrived or null if there aren’t any active calls. This method is for computer-telephony integration (CTI); it’s only available in API version 24.0 or later.

-   **[onCallBegin()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-oncallbegin.md)**  


    Registers a function that is called when a call begins (comes in). This method is for computer-telephony integration (CTI); it’s only available in API version 24.0 or later.

-   **[onCallEnd()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-oncallend.md)**  


    Registers a function that is called when a call ends. This method is for computer-telephony integration (CTI); it’s only available in API version 24.0 or later.

-   **[onCallLogSaved()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-oncalllogsaved.md)**  


    Registers a function that is fired when an interaction log saves a call log. Use to get information or send information between an interaction log and a custom console component. This method is only available in API version 31.0 or later.

-   **[onSendCTIMessage()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onsendctimessage.md)**  


    Registers a function that is fired when a message is sent with the [sendCTIMessage()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-sendctimessage.md). Use to get information or send information between an interaction log and a custom console component. This method is only available in API version 31.0 or later.

-   **[sendCTIMessage()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-sendctimessage.md)**  


    Sends a message to the CTI adapter or Open CTI. This method is for computer-telephony integration (CTI); it’s only available in API version 24.0 or later.

-   **[setCallAttachedData()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcallattacheddata.md)**  


    Sets the call data associated with a call object ID. Use to get information or send information between an interaction log and a custom console component.This method is only available in API version 31.0 or later.

-   **[setCallObjectIds()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcallobjectids.md)**  


    Sets call object IDs, in ascending order of arrival. This method is only available in API version 31.0 or later.


