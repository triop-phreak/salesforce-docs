---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06c6301d57033fa6674e58e25bd7f02461c677ea65cccab975743ff368f2652e
title: Interact with Automation Studio
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/interacting_with_automation_studio_via_the_web_service_soap_api.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/interacting_with_automation_studio_via_the_web_service_soap_api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d5420e96afe66ec238f572da6b1ab84cd91978cc7f0704da38b8352614d0bdf
products:
  - Marketing Cloud Engagement
---
# Interact with Automation Studio

Use SOAP API to interact with Automation Studio. You can use SOAP API to perform these actions in Automation Studio using your own application or development environment:

- [Create an automation, including all steps and tasks included in the automation](#create-an-automation)
- [Perform an automation immediately](#perform-an-automation-immediately)
- [Retrieve the status of an automation already in progress](#retrieve-an-automation)
- [Retrieve the status of a single automation instance](#retrieve-a-single-instance-of-an-existing-automation)
- [Update an automation](#update-an-automation)
- [Pause an automation](#pause-an-automation)

## Prerequisites

Automation Studio must be enabled for your account.

## Code Examples

Use these code examples with automations that were created using SOAP API. To interact with these automations, use the `NewObjectID` value returned when you created the automation using SOAP API. If you don't have this value or if you want to interact with an automation created in the web interface, contact Salesforce Customer Support to retrieve the ID. We recommend that you use SOAP API to create the automations if you plan to use subsequent API calls to interact with them.

### Create an Automation

This sample SOAP envelope shows how to create an automation.

```none
POST /Service.asmx HTTP/1.1
Host: YOUR_DOMAIN.soap.marketingcloudapis.com
Content-Type: text/xml;charset=UTF-8
SOAPaction: Create
```

```xml
<soapenv:Envelope
  xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xmlns:xsd="http://www.w3.org/2001/XMLSchema"
  xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing"
  xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd"
  xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd"
>
  <soapenv:Header>
    <wsse:Security soapenv:mustUnderstand="1">
      <wsse:UsernameToken>
        <wsse:Username>username</wsse:Username>
        <wsse:Password>password</wsse:Password>
      </wsse:UsernameToken>
    </wsse:Security>
  </soapenv:Header>
  <soapenv:Body>
    <CreateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Options />
      <Objects xsi:type="Automation">
        <Client>
          <ID>1234567</ID>
        </Client>
        <Name>AUT_ONEOFF</Name>
        <CustomerKey>AUT_ONEOFF</CustomerKey>
        <Description>AUT_ONEOFF</Description>
        <AutomationTasks>
          <AutomationTask>
            <PartnerKey xsi:nil="true" />
            <ObjectID xsi:nil="true" />
            <Name>Task 1</Name>
            <Activities>
              <Activity>
                <PartnerKey xsi:nil="true" />
                <ObjectID>c7ccca24-4567-4317-b8d0-3874d69c130c</ObjectID>
                <Name>Query 1</Name>
                <ActivityObject xsi:type="QueryDefinition">
                  <PartnerKey xsi:nil="true" />
                  <ObjectID>c7ccca24-4567-4317-b8d0-3874d69c130c</ObjectID>
                  <CustomerKey>546012e7-4438-4526-9e6c-5ec73939848b</CustomerKey>
                  <Name>BrowseAbandon_US_Unica_Sendable_Audience_Approved</Name>
                </ActivityObject>
              </Activity>
            </Activities>
          </AutomationTask>
        </AutomationTasks>
        <AutomationType>scheduled</AutomationType>
      </Objects>
    </CreateRequest>
  </soapenv:Body>
</soapenv:Envelope>
```

The response indicates the status of the request.

```xml
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing" xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
  <soap:Header>
    <wsa:Action>CreateResponse</wsa:Action>
    <wsa:MessageID>urn:uuid:663bdbf6-b24d-45cf-bb4f-0f849228906d</wsa:MessageID>
    <wsa:RelatesTo>urn:uuid:28100dbe-b01f-4bbc-aac5-88bb9e2d9ee5</wsa:RelatesTo>
    <wsa:To>http://schemas.xmlsoap.org/ws/2004/08/addressing/role/anonymous</wsa:To>
    <wsse:Security>
      <wsu:Timestamp wsu:Id="Timestamp-95b6f164-6835-4d46-9d9d-e9f67cf8a9dc">
        <wsu:Created>2013-10-04T17:32:11Z</wsu:Created>
        <wsu:Expires>2013-10-04T17:37:11Z</wsu:Expires>
      </wsu:Timestamp>
    </wsse:Security>
  </soap:Header>
  <soap:Body>
    <CreateResponse xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Results>
        <StatusCode>OK</StatusCode>
        <OrdinalID>0</OrdinalID>
        <NewID>0</NewID>
        <NewObjectID>1856a6fb-12dd-4472-a822-8b6ef77b7fd7</NewObjectID>
        <Object xsi:type="Automation">
          <PartnerKey xsi:nil="true"/>
          <ObjectID xsi:nil="true"/>
        </Object>
      </Results>
      <RequestID>522fc2a8-cbbd-4868-8b4b-d14facaa9a03</RequestID>
      <OverallStatus>OK</OverallStatus>
    </CreateResponse>
  </soap:Body>
</soap:Envelope>
```

### Perform an Automation Immediately

This sample SOAP envelope shows how to perform an automation immediately.

```none
POST /Service.asmx HTTP/1.1
Host: YOUR_DOMAIN.soap.marketingcloudapis.com
Content-Type: text/xml;charset=UTF-8
SOAPaction: Perform
```

```xml
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing" xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
   <soapenv:Header>
      <wsse:Security soapenv:mustUnderstand="1">
         <wsse:UsernameToken>
            <wsse:Username>Username</wsse:Username>
            <wsse:Password>Password</wsse:Password>
         </wsse:UsernameToken>
      </wsse:Security>
   </soapenv:Header>
   <soapenv:Body>
      <PerformRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
         <Action>start</Action>
         <Definitions>
            <Definition xsi:type="Automation">
               <Client>
                  <ID>1234567</ID>
               </Client>
               <ObjectID>d3f5e492-f1a9-47be-a510-15b0d8de65d3</ObjectID>
            </Definition>
         </Definitions>
      </PerformRequestMsg>
   </soapenv:Body>
</soapenv:Envelope>
```

## Retrieve an Automation

This sample SOAP envelope shows how to retrieve information about an automation.

```none
POST /Service.asmx HTTP/1.1
Host: YOUR_DOMAIN.soap.marketingcloudapis.com
Content-Type: text/xml;charset=UTF-8
SOAPaction: Retrieve
```

```xml
<s:Envelope
	xmlns:s="http://schemas.xmlsoap.org/soap/envelope/"
	xmlns:u="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
	<s:Header>
		<o:Security
			xmlns:o="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd" s:mustUnderstand="1">
			<o:UsernameToken u:Id="uuid-4e7d733b-f16d-44e1-b947-b27ce4cda3fe-1">
				<o:Username>ccc</o:Username>
				<o:Password Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText">ccc</o:Password>
			</o:UsernameToken>
		</o:Security>
	</s:Header>
	<s:Body
		xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
		xmlns:xsd="http://www.w3.org/2001/XMLSchema">
		<RetrieveRequestMsg
			xmlns="http://exacttarget.com/wsdl/partnerAPI">
			<RetrieveRequest>
				<ClientIDs>
					<ClientID>1234567</ClientID>
				</ClientIDs>
				<ObjectType>Automation</ObjectType>
				<Properties>ProgramID</Properties>
				<Properties>Name</Properties>
				<Properties>Description</Properties>
				<Properties>RecurrenceID</Properties>
				<Properties>CustomerKey</Properties>
				<Properties>IsActive</Properties>
				<Properties>CreatedDate</Properties>
				<Properties>ModifiedDate</Properties>
				<Properties>Status</Properties>
				<Filter xsi:type="SimpleFilterPart">
					<Property>ProgramID</Property>
					<SimpleOperator>equals</SimpleOperator>
					<Value>aa697ba2-3531-4c26-8669-20594a949145</Value>
				</Filter>
			</RetrieveRequest>
		</RetrieveRequestMsg>
	</s:Body>
</s:Envelope>
```

The response includes data for the fields specified in the request.

```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope
	xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xmlns:xsd="http://www.w3.org/2001/XMLSchema"
	xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing"
	xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd"
	xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
	<soap:Body>
		<RetrieveResponseMsg
			xmlns="http://exacttarget.com/wsdl/partnerAPI">
			<OverallStatus>MoreDataAvailable</OverallStatus>
			<RequestID>147c8363-3cbb-40fa-96b0-b242d51cacc5</RequestID>
			<Results xsi:type="Automation">
				<PartnerKey/>
				<PartnerProperties>
					<Name>AutomationType</Name>
					<Value>scheduled</Value>
				</PartnerProperties>
				<CreatedDate>2014-04-24T07:02:53.857</CreatedDate>
				<ModifiedDate>2014-04-24T07:33:53.27</ModifiedDate>
				<ObjectID>8b6aea33-6f91-4556-bae3-794650b328eb</ObjectID>
				<CustomerKey>aa697ba2-3531-4c26-8669-20594a949145</CustomerKey>
				<ObjectState/>
				<Name>Example Automation</Name>
				<Description>SOAP API Created Example</Description>
				<Keyword/>
				<AutomationTasks>
					<AutomationTask>
						<PartnerKey xsi:nil="true"/>
						<ObjectID xsi:nil="true"/>
						<AutomationTaskType>42</AutomationTaskType>
						<Activities>
							<Activity>
								<PartnerKey xsi:nil="true"/>
								<ObjectID>5a0d3995-0cf2-4fcf-bb6b-c2cfc50e0c8b</ObjectID>
								<Name>MyEmailSendDefinition</Name>
								<IsActive>true</IsActive>
								<Definition>
									<PartnerKey xsi:nil="true"/>
									<ObjectID xsi:nil="true"/>
									<CustomerKey>aa697ba2-3531-4c26-8669-20594a949145</CustomerKey>
								</Definition>
								<Sequence>0</Sequence>
							</Activity>
						</Activities>
					</AutomationTask>
				</AutomationTasks>
				<IsActive>true</IsActive>
				<Status>2</Status>
				<AutomationType>scheduled</AutomationType>
			</Results>
		</RetrieveResponseMsg>
	</soap:Body>
</soap:Envelope>
```

## Retrieve a Single Instance of an Existing Automation

Use the `Automation` ID and `AutomationInstanceID` fields to retrieve existing automations.

```none
POST /Service.asmx HTTP/1.1
Host: YOUR_DOMAIN.soap.marketingcloudapis.com
Content-Type: text/xml;charset=UTF-8
SOAPaction: Retrieve
```

```xml
<Envelope
  xmlns="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <Header>
    <fueloauth>YOUR_ACCESS_TOKEN</fueloauth>
  </Header>
  <Body>
    <RetrieveRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI ">
      <RetrieveRequest>
        <ObjectType>AutomationInstance</ObjectType>
        <Properties>ProgramID</Properties>
        <Properties>Status</Properties>
        <Properties>Name</Properties>
        <Properties>CreatedDate</Properties>
        <Properties>ModifiedDate</Properties>
        <Properties>CustomerKey</Properties>
        <Properties>RecurrenceID</Properties>
        <Properties>ClientID</Properties>
        <Filter xsi:type="SimpleFilterPart">
          <Property>ProgramInstanceID</Property>
          <SimpleOperator>equals</SimpleOperator>
          <Value>4948b9f5-5f88-4b3f-bf84-5faf8014b5a2</Value>
          <!-- GUID Value for ProgramInstanceID is returned from Automation Perform as the ObjectID -->
        </Filter>
      </RetrieveRequest>
    </RetrieveRequestMsg>
  </Body>
</Envelope>
```

## Update an Automation

This sample SOAP envelope shows how to update an automation.

```none
POST /Service.asmx HTTP/1.1
Host: YOUR_DOMAIN.soap.marketingcloudapis.com
Content-Type: text/xml;charset=UTF-8
SOAPaction: Update
```

```xml
<s:Envelope
  xmlns:s="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:u="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
  <s:Header>
    <o:Security s:mustUnderstand="1" xmlns:o="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd">
      <o:UsernameToken u:Id="uuid-4058d7c8-2104-490a-a67f-88de530a4506-1">
        <o:Username>XXXXX</o:Username>
        <o:Password Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText">XXXXX</o:Password>
      </o:UsernameToken>
    </o:Security>
  </s:Header>
  <s:Body xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <UpdateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Options/>
      <Objects xsi:type="Automation">
        <PartnerKey xsi:nil="true"/>
        <ObjectID>8b6aea33-6f91-4556-bae3-794650b328eb</ObjectID>
        <Name>This automation received a new name</Name>
      </Objects>
    </UpdateRequest>
  </s:Body>
</s:Envelope>
```

## Pause an Automation

This sample SOAP envelope shows how to pause an automation.

```none
POST /Service.asmx HTTP/1.1
Host: YOUR_DOMAIN.soap.marketingcloudapis.com
Content-Type: text/xml;charset=UTF-8
SOAPaction: Perform
```

```xml
<soap:Envelope
	xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xmlns:xsd="http://www.w3.org/2001/XMLSchema"
	xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing"
	xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd"
	xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
	<soap:Header>
		<wsse:Security soap:mustUnderstand="1">
			<wsse:UsernameToken wsu:Id="SecurityToken-4c1eed3b-75ee-4d19-8712-731028aaad77">
				<wsse:Username>XXXXX</wsse:Username>
				<wsse:Password Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText">XXXXX</wsse:Password>
			</wsse:UsernameToken>
		</wsse:Security>
	</soap:Header>
	<soap:Body>
		<ScheduleRequestMsg
			xmlns="http://exacttarget.com/wsdl/partnerAPI">
			<Action>pause</Action>
			<Schedule></Schedule>
			<Interactions>
				<Interaction xsi:type="Automation">
					<ObjectID>78d55eb5-0811-4638-a574-374a242426f7</ObjectID>
				</Interaction>
			</Interactions>
		</ScheduleRequestMsg>
	</soap:Body>
</soap:Envelope>
```
