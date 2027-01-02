---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44fafcc13ed3b95dbac54ef8e482ecac03be0553126f3ec9de48c0d145fd3245
title: Send Real-Time Signals
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-voicecalls-realtime-conversation.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-voicecalls-realtime-conversation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffe9b667619af91d539410f4873493a4a2d656ca611dc22c58e000f2cf06b782
products:
  - Service Cloud Voice
---

# Send Real-Time Signals

Voice resiliency ensures that calls can still go through when the number of conversations is over limit or when the background service is affected.

Add support for sending real-time signals so that Salesforce can ingest the signals from your partner telephony system.

Perform the steps in this document to support sending real-time signals, giving administrators the ability to set up intelligent signals when they configure Conversation Intelligence rules. In the following steps, you will add support for sending real-time signals, implement the IntelligenceServiceProvider Apex interface and related classes, and then create and deploy the managed package for distribution to customers.

After the customer installs the managed package in their org, they can set the intelligence signal source and signal types when they create a Conversation Intelligence rule.

To add support for sending real-time signals, follow these instructions.

1.  When you import the ConversationVendorInfo record, set the CapabilitiesSupportsIntelligence field to true to enable the feature.
2.  Using the following code blocks as guides, implement the `service_cloud_voice.IntelligenceServiceProvider` Apex interface and related classes.

    IntelligenceServiceProvider Apex Interface. Implement this interface to add support for sending real-time signals.

    ```nolang
    global interface IntelligenceServiceProvider {
      /**
       * This method is to get a map of supported intelligence services and corresponding signal types
       * @return IntelligenceServiceResponse
       */
      IntelligenceServiceResponse getSupportedIntelligenceServicesAndSignalTypes(IntelligenceServiceRequest intelligenceServiceRequest);
    }
    
    ```

    IntelligenceServiceRequest Apex Class. The following class definition represents the shape of the request payload that is needed for the `IntelligenceServiceResponse getSupportedIntelligenceServicesAndSignalTypes` method.

    ```nolang
    global with sharing class IntelligenceServiceRequest {
      private ContactCenterInfo contactCenterInfo;
      /**
       * Constructor for creating IntelligenceServiceRequest
       * @param contactCenterInfo contact center info
       */
      global IntelligenceServiceRequest(ContactCenterInfo contactCenterInfo) {
        this.contactCenterInfo = contactCenterInfo;
      }
      global ContactCenterInfo getContactCenterInfo() {
        return contactCenterInfo;
      }
    }
    ```

    IntelligenceServiceResponse Apex Class. This class definition represents the shape of the response that is returned from the `IntelligenceServiceResponse getSupportedIntelligenceServicesAndSignalTypes` method.

    ```nolang
    global with sharing class IntelligenceServiceResponse extends PartnerResponse {
      private List<IntelligenceServiceAndSignalsInfo> intelligenceServiceAndSignalsInfos;
      /**
       * Constructor for creating IntelligenceServiceResponse
       * @param intelligenceServiceInfos Map of supported intelligence services and corresponding signal types
       */
      global IntelligenceServiceResponse(boolean success, String errorMessage, List<IntelligenceServiceAndSignalsInfo> intelligenceServiceAndSignalsInfos) {
      super(success, errorMessage);
      this.intelligenceServiceAndSignalsInfos = intelligenceServiceAndSignalsInfos;
      }
      /**
       * @return supported intelligence services and corresponding signal types
       */
      global List<IntelligenceServiceAndSignalsInfo> getIntelligenceServiceAndSignalsInfos() {
        return this.intelligenceServiceAndSignalsInfos;
      }
    }
    ```

    IntelligenceServiceAndSignalsInfo Apex Class. This class definition represents an individual instance of an intelligence service along with a list of the supported signal types. The `IntelligenceServiceResponse` class contains this class.

    ```nolang
    global with sharing class IntelligenceServiceAndSignalsInfo {
      private String service;
      private String masterLabel;
      private Set<IntelligenceSignalType> signalTypes;
      /**
       * Constructor for creating IntelligenceServiceInfo.
       * @param List of Services and Supported SignalTypes for the Service.
       */
      global IntelligenceServiceAndSignalsInfo(String service, String masterLabel, Set<IntelligenceSignalType> signalTypes) {
        this.service = service;
        this.masterLabel = masterLabel;
        this.signalTypes = signalTypes;
      }
      global String getService() {
        return this.service;
      }
      global String getMasterLabel() {
        return this.masterLabel;
      }
      global Set<IntelligenceSignalType> getSignalTypes() {
        return this.signalTypes;
      }
    }
    ```

    IntelligenceSignalType Apex Class. This enum represents the list of supported intelligence signal types. This class is used in the `IntelligenceServiceAndSignalsInfo` Apex class.

    ```nolang
    global enum IntelligenceSignalType {
      Category,
      Sentiment
    }
    ```

    Sample Implementation. Use the following sample to add your implementation to the `IntelligenceServiceProvider` class:

    ```nolang
    /**
    * Adds support for sending real-time signals,
    * <INTELLIGENCE SERVICE> represents the intelligence service that the partner is using. This name is unique to each partner. . For example, if the partner telephony vendor is NICE, set <INTELLIGENCE SERVICE> to CXoneAgentAssistService. If the partner telephony is another vendor, reach out to your PM to find the value for <INTELLIGENCE SERVICE>.
    * <INTELLIGENCE SERVICE NAME> is the label name describing the intelligence service that the partner uses. For example,  if the intelligence service is CXone, set <INTELLIGENCE SERVICE NAME> to CXone Agent Assist Service.
    */
    global class intelligenceService implements service_cloud_voice.IntelligenceServiceProvider {
      global service_cloud_voice.IntelligenceServiceResponse getSupportedIntelligenceServicesAndSignalTypes(service_cloud_voice.IntelligenceServiceRequest intelligenceServiceRequest) {
        List<service_cloud_voice.IntelligenceServiceAndSignalsInfo> intelligenceServiceAndSignalsInfos = new List<service_cloud_voice.IntelligenceServiceAndSignalsInfo>();
    
        Set<service_cloud_voice.IntelligenceSignalType> signalTypes = new Set<service_cloud_voice.IntelligenceSignalType>();
        signalTypes.add(service_cloud_voice.IntelligenceSignalType.Sentiment);
    
        intelligenceServiceAndSignalsInfos.add(new service_cloud_voice.IntelligenceServiceAndSignalsInfo(‘<INTELLIGENCE SERVICE>’, ‘<INTELLIGENCE SERVICE NAME>’, signalTypes));
    
        return new service_cloud_voice.IntelligenceServiceResponse(true, null, intelligenceServiceAndSignalsInfos);
      }
    }
    ```

3.  Prepare the managed package.


    -   If you’ve never deployed a managed package for Salesforce Voice, deploy the managed package now.
    -   If you’ve deployed a managed package for Salesforce Voice before, update the managed packages with your implementation of the IntelligenceServiceProvider class.
    After you prepare the managed package, copy the URL and send it to your customer, who will use it to install the managed package in their org.


