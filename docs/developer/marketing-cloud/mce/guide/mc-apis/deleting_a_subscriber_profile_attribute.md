---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 559fb46cbfd0726fc8ffc4e33fff2db64280e87cf42fed48657952a68b6a8ac2
title: Delete a Subscriber Profile Attribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/deleting_a_subscriber_profile_attribute.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/deleting_a_subscriber_profile_attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6735b5540bbd5680eb3f78da7437bbccbad7046a2372a435c13174eafef24934
products:
  - Marketing Cloud Engagement
---
# Delete a Subscriber Profile Attribute

This page contains information about deleting a subscriber profile attribute using the SOAP API.

## Why Delete a Subscriber Profile Attribute

You can remove subscriber profile attributes with this call when you no longer want to use or retain this information.

## How to Delete a Subscriber Profile Attribute

Use the sample code below as a model to create your own API call. Use the SOAP request to validate that you've included all applicable information.

### Sample Java Code (Axis 1.4)

```
public void testDeleteAttributeForSubscriber() throws RemoteException {
        Soap_PortType stub = init();
        ConfigureRequestMsg configureRequestMsg = new ConfigureRequestMsg();
        PropertyDefinition definition = new PropertyDefinition();
        //create special Attribute under profile management, this attribute holds html content
        definition.setName("SamplePropertyDefinition");
        definition.setPropertyType(PropertyType.value1);
        //Set ClientID to create attribute on sub-account
        ConfigureOptions options = new ConfigureOptions();
        ClientID clientID = new ClientID();
        clientID.setID(232538);
        options.setClient(clientID);  //this creates attribute in sub-account
        //definition.setClient(clientID); //this creates attribute in parent-account
        configureRequestMsg.setOptions(options);
        configureRequestMsg.setAction("delete");
        APIObject[] objects = {definition};
        configureRequestMsg.setConfigurations(objects);
        //API call to delete to Attribute....
        ConfigureResponseMsg responseMsg = stub.configure(configureRequestMsg);
        assertNotNull(responseMsg.getOverallStatusMessage());
    }
```

### SOAP Request

```
<s:Body xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema">
     <ConfigureRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
          <Action>delete</Action>
          <Options>
              <Client>
                  <ID>232538</ID>
                  <!--SubAccount-->
              </Client>
          </Options>
          <Configurations>
              <Configuration xsi:type="PropertyDefinition">
                  <Name>Subject_Revoooo</Name>
              </Configuration>
          </Configurations>
    </ConfigureRequestMsg>
</s:Body>
```
