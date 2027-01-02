---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fd17a80888db3be45ca209ad7d34b89e4654c0e57bf59d7c9b159122ec95fa9
title: Retrieve the Availability Status of a Marketing Cloud Engagement Account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/retrieving_the_availability_status_of_an_exacttarget_account.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_the_availability_status_of_an_exacttarget_account.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e1ad33f24a2de841ae988c0584093ca8d87178025372ebb8678495479377fed
products:
  - Marketing Cloud Engagement
---
# Retrieve the Availability Status of a Marketing Cloud Engagement Account

You can use the GetSystemStatus API call to retrieve the status of SOAP API.

Use this call only to handle exceptions. Don’t use it before every request. New SOAP faults provide more information about application issues resulting in failed logins.

Take the following actions based on the availability status:

- If the GetSystemStatus call returns **OK**, no action is required.
- If the GetSystemStatus call returns **InMaintenance**, place your application into a queuing mode and periodically make the GetSystemStatus call until the status returns to OK.
- If the GetSystemStatus call returns **UnplannedOutage**, place your application into a queuing mode, contact Salesforce Customer Support, and periodically make the GetSystemStatus call until the status returns to OK.

## How to Retrieve the Availability Status of an Account

Use the sample code below as a model to set up your own API call. The code uses the GetSystemStatus call, which returns one of the following three result messages:

- **OK**: All systems are available.
- **InMaintenance**: Some systems are undergoing planned maintenance.
- **UnplannedOutage**: Some systems are experiencing an unplanned outage.

The SystemStatusResult object contains the applicable message.

### Retrieving the System Status

To properly understand and act upon the system status, your environment must include the following elements:

#### Global Status Container

Your application must include a global status container. The value of this container allows your application to change code paths to ensure all messages are stored while waiting for the status to return to `OK`. If the global status container contains an `InMaintenance` or `UnplannedOutage` status, be sure to wait for the scheduled status call (described below) to update the global status container to the **OK** status.

#### Scheduled Status Calls

Your application must include a scheduled status-checking component that can respond to error situations and update the global status container if the status is different. We recommend that you execute the `GetCurrentStatus` call every 10 minutes. Don't run the call prior to every API call or at an interval less than 10 minutes.

#### Exception Handling

Your application must execute the `GetSystemStatus` call when SOAP exceptions occur in your application. If the `GetSystemStatus` call returns anything other than `OK`, the API updates the global status container.

### Sample Code

```
// 1. Invoke the GetSystemStatus Call
string message;
SystemStatusResult[] results = integrationFramework.GetSystemStatus(null, out status, out message, out requestID);
// 2. Output the Overall Status of the Request
Console.WriteLine("Status: {0}", status);
// 3. Output the Status of the System
foreach (SystemStatusResult result in results)
{
    Console.WriteLine("_________________");
    Console.WriteLine(result.SystemStatus);
}
```

### Output

```
Status: OK
_________________
OK
```

### Sample SOAP Envelope

```
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing" xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
    <soap:Header>
        <wsa:Action>GetSystemStatus</wsa:Action>
        <wsa:MessageID>urn:uuid:fc2849b5-e480-43a4-ad07-5cb1be9a37c9</wsa:MessageID>
        <wsa:ReplyTo>
            <wsa:Address>http://schemas.xmlsoap.org/ws/2004/08/addressing/role/anonymous</wsa:Address>
        </wsa:ReplyTo>
        <wsa:To>https://YOUR_SUBDOMAIN.soap.marketingcloudapis.com/Service.asmx</wsa:To>
        <wsse:Security soap:mustUnderstand="1">
            <wsse:UsernameToken xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd" wsu:Id="SecurityToken-db1066a9-acf1-4f1b-a455-12e721913742">
                <wsse:Username>XXXX</wsse:Username>
                <wsse:Password Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText">XXXX</wsse:Password>
            </wsse:UsernameToken>
        </wsse:Security>
    </soap:Header>
    <soap:Body>
        <SystemStatusRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
<Options />
        </SystemStatusRequestMsg>
  </soap:Body>
</soap:Envelope>
```

## Related Items

- [GetSystemStatus Method](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/getsystemstatus.md)
- [SystemStatusResult Object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/systemstatusresult.md)
