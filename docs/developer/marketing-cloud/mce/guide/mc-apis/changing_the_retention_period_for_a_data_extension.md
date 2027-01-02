---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99e8212a958e47c0e3575b3663321aab54c4de8a1001f68bd420c20d55a0b091
title: Change the Retention Period for a Data Extension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/changing_the_retention_period_for_a_data_extension.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/changing_the_retention_period_for_a_data_extension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1c38ba34ef2b345daab19d15bfd1e58fc0a156ac365e3a3cfc178977dda89be
products:
  - Marketing Cloud Engagement
---
# Change the Retention Period for a Data Extension

The data extension retention date determines when data extensions are deleted. To make room for more data, you can change the retention date. For example, if you currently keep your data for 30 days, you can change the retention period to seven days to clear the data more quickly. Call the data extension by Name or ObjectID.

You can update the data extension retention period that is specified in these properties:

- DataRetentionPeriodLength
- ResetRetentionPeriodOnImport
- DeleteAtEndofRetentionPeriod
- RetainUntil
- DataRetentionPeriod You can't update RowBasedRetention.

## Sample SOAP Request to Set Length of Data Retention Period



```xml
<?xml version="1.0" encoding="UTF-8"?>
    <SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
        <SOAP-ENV:Header>
            <wsse:Security xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
                <wsu:Timestamp>
                    <wsu:Created>2011-04-02T05:47:36Z</wsu:Created>
                    <wsu:Expires>2011-04-02T05:52:36Z</wsu:Expires>
                </wsu:Timestamp>
                <wsse:UsernameToken>
                    <wsse:Username>XXX</wsse:Username>
                    <wsse:Password Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText">XXX</wsse:Password>
                    <wsse:Nonce>0orzEsVptrJo8uRGLWq58zslssM=</wsse:Nonce>
                    <wsu:Created>2011-04-02T05:47:36Z</wsu:Created>
                </wsse:UsernameToken>
            </wsse:Security>
        </SOAP-ENV:Header>
        <SOAP-ENV:Body>
            <UpdateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
                <Options/>
                    <ns1:Objects xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI" xsi:type="ns1:DataExtension">
                        <ns1:ModifiedDate xsi:nil="true"/>
                        <ns1:Name>Name of Data Extension</ns1:Name>
                        <ns1:DataRetentionPeriodLength>7</ns1:DataRetentionPeriodLength>
                        <ns1:DataRetentionPeriod>Months</ns1:DataRetentionPeriod>
                        <ns1:ResetRetentionPeriodOnImport>true</ns1:ResetRetentionPeriodOnImport>
                        <ns1:DeleteAtEndOfRetentionPeriod>true</ns1:DeleteAtEndOfRetentionPeriod>
                    </ns1:Objects>
            </UpdateRequest>
        </SOAP-ENV:Body>
    </SOAP-ENV:Envelope>
```

## Sample SOAP Response to Set Length of Data Retention Period



```xml
<?xml version="1.0" encoding="UTF-8"?>
    <soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing" xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
        <soap:Header>
            <wsa:Action>UpdateResponse</wsa:Action>
            <wsa:MessageID>urn:uuid:d4550cf8-9c0a-4292-8790-1a02b846af76</wsa:MessageID>
            <wsa:RelatesTo>urn:uuid:f84b65b9-c21c-4240-91f6-fc1ba0076a37</wsa:RelatesTo>
            <wsa:To>http://schemas.xmlsoap.org/ws/2004/08/addressing/role/anonymous</wsa:To>
            <wsse:Security>
                <wsu:Timestamp wsu:Id="Timestamp-3c4bca15-8e9d-428a-a1fe-51ae413f1a5e">
                    <wsu:Created>2011-04-02T05:47:36Z</wsu:Created>
                    <wsu:Expires>2011-04-02T05:52:36Z</wsu:Expires>
                </wsu:Timestamp>
            </wsse:Security>
        </soap:Header>
        <soap:Body>
            <UpdateResponse xmlns="http://exacttarget.com/wsdl/partnerAPI">
                <Results>
                    <StatusCode>OK</StatusCode>
                    <StatusMessage>Data Extension updated.</StatusMessage>
                    <OrdinalID>0</OrdinalID>
                    <Object xsi:type="DataExtension">
                        <ns1:ModifiedDate xsi:nil="true"/>
                        <ns1:ObjectID>146ea26b-eb5c-e011-8559-001e0bbae8cc</ns1:ObjectID>
                        <ns1:Name>Name of Data Extension</ns1:Name>
                        <ns1:DataRetentionPeriodLength>7</ns1:DataRetentionPeriodLength>
                        <ns1:DataRetentionPeriod>Months</ns1:DataRetentionPeriod>
                        <ns1:ResetRetentionPeriodOnImport>true</ns1:ResetRetentionPeriodOnImport>
                        <ns1:DeleteAtEndOfRetentionPeriod>true</ns1:DeleteAtEndOfRetentionPeriod>
                    </Object>
                </Results>
                <RequestID>0c9937b3-1f61-4656-8c9a-91e20644f370</RequestID>
                <OverallStatus>OK</OverallStatus>
            </UpdateResponse>
        </soap:Body>
    </soap:Envelope>
```

## Sample SOAP Request to Set End of Data Retention Period



```xml
<?xml version="1.0" encoding="UTF-8"?>
    <soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing" xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
        <soap:Header>
            <wsa:Action>UpdateResponse</wsa:Action>
            <wsa:MessageID>urn:uuid:d4550cf8-9c0a-4292-8790-1a02b846af76</wsa:MessageID>
            <wsa:RelatesTo>urn:uuid:f84b65b9-c21c-4240-91f6-fc1ba0076a37</wsa:RelatesTo>
            <wsa:To>http://schemas.xmlsoap.org/ws/2004/08/addressing/role/anonymous</wsa:To>
            <wsse:Security>
                <wsu:Timestamp wsu:Id="Timestamp-3c4bca15-8e9d-428a-a1fe-51ae413f1a5e">
                    <wsu:Created>2011-04-02T05:47:36Z</wsu:Created>
                    <wsu:Expires>2011-04-02T05:52:36Z</wsu:Expires>
                </wsu:Timestamp>
            </wsse:Security>
        </soap:Header>
        <soap:Body>
            <UpdateResponse xmlns="http://exacttarget.com/wsdl/partnerAPI">
                <Results>
                    <StatusCode>OK</StatusCode>
                    <StatusMessage>Data Extension updated.</StatusMessage>
                    <OrdinalID>0</OrdinalID>
                    <Object xsi:type="DataExtension">
                        <ns1:ModifiedDate xsi:nil="true"/>
                        <ns1:ObjectID>146ea26b-eb5c-e011-8559-001e0bbae8cc</ns1:ObjectID>
                        <ns1:Name>Name of Data Extension</ns1:Name>
                        <ns1:DataRetentionPeriodLength>7</ns1:DataRetentionPeriodLength>
                        <ns1:DataRetentionPeriod>Months</ns1:DataRetentionPeriod>
                        <ns1:ResetRetentionPeriodOnImport>true</ns1:ResetRetentionPeriodOnImport>
                        <ns1:DeleteAtEndOfRetentionPeriod>true</ns1:DeleteAtEndOfRetentionPeriod>
                    </Object>
                </Results>
                <RequestID>0c9937b3-1f61-4656-8c9a-91e20644f370</RequestID>
                <OverallStatus>OK</OverallStatus>
            </UpdateResponse>
        </soap:Body>
    </soap:Envelope>
```

## Sample SOAP Response to Set End of Data Retention Period



```xml
<?xml version="1.0" encoding="UTF-8"?>
    <soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing" xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
        <soap:Header>
            <wsa:Action>UpdateResponse</wsa:Action>
            <wsa:MessageID>urn:uuid:f61440a2-d9c0-4bea-8926-10b0ae7eae31</wsa:MessageID>
            <wsa:RelatesTo>urn:uuid:a1fac280-09f5-40fb-a069-e2ef627fcde8</wsa:RelatesTo>
            <wsa:To>http://schemas.xmlsoap.org/ws/2004/08/addressing/role/anonymous</wsa:To>
            <wsse:Security>
                <wsu:Timestamp wsu:Id="Timestamp-f90df106-30d0-46ab-a652-2f651b9d6e7b">
                    <wsu:Created>2011-04-02T05:42:36Z</wsu:Created>
                    <wsu:Expires>2011-04-02T05:47:36Z</wsu:Expires>
                </wsu:Timestamp>
            </wsse:Security>
        </soap:Header>
        <soap:Body>
            <UpdateResponse xmlns="http://exacttarget.com/wsdl/partnerAPI">
                <Results>
                    <StatusCode>OK</StatusCode>
                    <StatusMessage>Data Extension updated.</StatusMessage>
                    <OrdinalID>0</OrdinalID>
                    <Object xsi:type="DataExtension">
                        <ModifiedDate xsi:nil="true"/>
                        <ObjectID>146ea26b-eb5c-e011-8559-001e0bbae8cc</ObjectID>
                        <Name>Name of Data Extension</Name>
                        <DeleteAtEndOfRetentionPeriod>true</DeleteAtEndOfRetentionPeriod>
                        <RetainUntil>2/5/2012</RetainUntil>
                    </Object>
                </Results>
                <RequestID>c494ca5e-b93e-4e69-8bb0-4903fcffc631</RequestID>
                <OverallStatus>OK</OverallStatus>
            </UpdateResponse>
        </soap:Body>
    </soap:Envelope>
```
