---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7ce5259ee1ccc20af58da973f6d553afd506576289d6ede63ee87c5cabeab51
title: Perform a Query Activity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/performing_a_query_activity_using_the_soap_web_service_api.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/performing_a_query_activity_using_the_soap_web_service_api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfb6d5c8837c11b5686d8b453e2e1502569ce29ec2800740ce308825463918c6
products:
  - Marketing Cloud Engagement
---
# Perform a Query Activity

You can use SOAP API to perform existing query activities and return the resulting data. You must create the query activity in the web interface before you can use SOAP API to perform the activity. You must use the ObjectID for the query definition, which you can find by performing a retrieve on the QueryDefinition object.

Identify your query activity with the specified ObjectID. Use these code examples as a model for your own code.

## Sample SOAP Request - Performing a Query Activity

```xml
<soap-ENV:Body>
  <PerformRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
   <Action>Start</Action>
   <Definitions>
    <ns1:Definition xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI" xsi:type="ns1:QueryDefinition">
     <ns1:PartnerKey xsi:nil="true"/>
     <ns1:ModifiedDate xsi:nil="true"/>
     <ns1:ObjectID>XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX</ns1:ObjectID>
    </ns1:Definition>
   </Definitions>
  </PerformRequestMsg>
</SOAP-ENV:Body>
```

## Sample SOAP Response - Performing a Query Activity

```xml
<soap:Body>
   <PerformResponseMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Results>
         <Result>
            <StatusCode>OK</StatusCode>
            <StatusMessage>QueryDefinition perform called successfully</StatusMessage>
            <Object xsi:type="QueryDefinition">
               <PartnerKey xsi:nil="true"/>
               <ModifiedDate xsi:nil="true"/>
               <ObjectID>XXXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX</ObjectID>
            </Object>
            <Task>
               <StatusCode>OK</StatusCode>
               <StatusMessage>OK</StatusMessage>
               <ID>123</ID>
               <InteractionObjectID>123456789</InteractionObjectID>
            </Task>
         </Result>
      </Results>
      <OverallStatus>OK</OverallStatus>
      <OverallStatusMessage/>
      <RequestID>123</RequestID>
   </PerformResponseMsg>
</soap:Body>
```

## Sample SOAP Envelope - Checking the Status of the Query Activity Asynchronous Result

The response to your request includes the TaskID, which you can use as a filter with the AsyncActivityStatus object to retrieve the status of the query activity.

```xml
<soapenv:Body>
   <RetrieveRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <RetrieveRequest>
         <ObjectType>AsyncActivityStatus</ObjectType>
         <Properties>Status</Properties>
         <Properties>StartTime</Properties>
         <Properties>EndTime</Properties>
         <Properties>TaskID</Properties>
         <Properties>ParentInteractionObjectID</Properties>
         <Properties>InteractionID</Properties>
         <Properties>Program</Properties>
         <Properties>StepName</Properties>
         <Properties>ActionType</Properties>
         <Properties>Type</Properties>
         <Properties>Status</Properties>
         <Properties>CustomerKey</Properties>
         <Properties>ErrorMsg</Properties>
         <Properties>CompletedDate</Properties>
         <Properties>StatusMessage</Properties>
         <Filter xsi:type="SimpleFilterPart">
            <Property>TaskID</Property>
            <SimpleOperator>equals</SimpleOperator>
            <Value>XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX</Value>
         </Filter>
      </RetrieveRequest>
   </RetrieveRequestMsg>
</soapenv:Body>
```

## See Also

- _Salesforce Help_: [Retrieving and Segmenting Data with a SQL Query Activity](https://help.salesforce.com/articleView?id=mktg.mc_as_using_the_query_activity.htm)
