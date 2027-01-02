---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e083318521f0efaa502213ecb22f4f8c1518922692bda0d6c3d5415a3fb9db9a
title: Understanding the Outbound Messaging WSDL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/om/sforce-api-om-outboundmessaging-wsdl.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-om-outboundmessaging-wsdl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6db21a84e5b28aad0578a3164fdb652ee44c77e4e087a630bc9f7e371166ef1a
products:
  - Salesforce Platform
---

# Understanding the Outbound Messaging WSDL

The rest of this topic examines relevant sections of the outbound messaging WSDL. Your WSDL can differ, depending on the choices you made when you set up outbound messaging for a particular event on a particular object.

## `notifications()`

This section defines the `notifications()` call, which creates an outbound message containing specified fields and values for a particular object or objects, and sends the values to a specified endpoint URL:

```xml
        <schema elementFormDefault="qualified" xmlns="http://www.w3.org/2001/XMLSchema"
         targetNamespace="http://soap.sforce.com/2005/09/outbound">
            <import namespace="urn:enterprise.soap.sforce.com" />
            <import namespace="urn:sobject.enterprise.soap.sforce.com" />

            <element name="notifications">
                <complexType>
                    <sequence>
                        <element name="OrganizationId" type="ent:ID" />
                        <element name="ActionId" type="ent:ID" />
                        <element name="SessionId" type="xsd:string" nillable="true" />
                        <element name="EnterpriseUrl" type="xsd:string" />
                        <element name="PartnerUrl" type="xsd:string" />
                        <element name="Notification" maxOccurs="100"
                          type="tns:OpportunityNotification" />
                    </sequence>
                </complexType>
            </element>
        </schema>
```

Use this table to understand the elements named in the notifications method definition:

| Name             | Type         | Description                                                                                                                                                            |
| ---------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `OrganizationId` | ID           | ID of the organization sending the message.                                                                                                                            |
| `ActionId`       | string       | The workflow rule (action) that triggers the message.                                                                                                                  |
| `SessionId`      | string       | Optional, a session ID to be used by endpoint URL client that is responding to the outbound message. It’s used by the receiving code to make calls back to Salesforce. |
| `EnterpriseURL`  | string       | URL to use to make API calls back to Salesforce using the enterprise WSDL.                                                                                             |
| `PartnerURL`     | string       | URL to use to make API calls back to Salesforce using the partner WSDL.                                                                                                |
| `Notification`   | Notification | Defined in the next section, contains the object datatype and its `Id`, for example OpportunityNotification or ContactNotification.                                    |

The Notification datatype is defined in the WSDL. In the following example, a Notification for opportunities is defined, based on the Notification entry of the [`notifications()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-om-outboundmessaging-wsdl.md) call definition:

```xml
            <complexType name="OpportunityNotification">
                <sequence>
                    <element name="Id" type="ent:ID" />
                    <element name="sObject" type="ens:Opportunity" />
                </sequence>
            </complexType>

```

Each object element (in our example, opportunities) contains the subset of the fields that you selected when you [created the outbound message](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-om-outboundmessaging-setting-up.md#defining-outbound-messaging). Each message Notification also has the object ID. Use the object ID to track redelivery attempts of notifications you've already processed.

## notificationsResponse

This element is the schema for sending an acknowledgment (ack) response to Salesforce.

```xml
            <element name="notificationsResponse">
                <complexType>
                    <sequence>
                        <element name="Ack" type="xsd:boolean" />
                    </sequence>
                </complexType>
            </element> //This section is the last in the types definition section.

```

You acknowledge all notifications in the message if there’s more than one.
