---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2175d424e4ade78874490b3719fe745f25e1be1103fb59b5c1d6981a298ede2b
title: Unsubscribe and Log an UnsubEvent with a LogUnsubEvent Execute Call
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/unsubscribing_and_logging_an_unsubevent_with_a_logunsubevent_execute_call.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/unsubscribing_and_logging_an_unsubevent_with_a_logunsubevent_execute_call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d020bddf3a19fba8923f79c21ee7be0042a9f0da8fdceb62e7ab4d9fcc769c35
products:
  - Marketing Cloud Engagement
---
# Unsubscribe and Log an UnsubEvent with a LogUnsubEvent Execute Call

Use the `LogUnsubEvent` call when you create a landing page or profile center functionality.

## How To Use theLogUnsubEvent Execute Call

The `LogUnsubEvent` Execute call uses these parameters.

| Parameter Name  | Description                                                                                                              |
| --------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `SubscriberID`  | The ID that uniquely identifies a subscriber.                                                                            |
| `SubscriberKey` | The client supplied ID that uniquely identifies a subscriber.                                                            |
| `EmailAddress`  | The email address of the subscriber.                                                                                     |
| `JobID`         | The ID of the job that sent the message.                                                                                 |
| `ListID`        | The ID of the list that the subscriber belonged to. You can use subscriber or publication lists (not suppression lists). |
| `BatchID`       | The ID of the batch within the Job.                                                                                      |
| `Reason`        | (Optional) The reason the subscriber is being unsubscribed.                                                              |

The parameters can be divided into three sections.

1.  Subscriber context
2.  Job context
3.  Unsub reason

If you make this call from the parent unit of an Enterprise 2.0 account, ensure that you include the ClientID of the child business account to return information specific to that business unit.

### Subscriber Context

The Subscriber Context is defined by the SubscriberID, SubscriberKey and EmailAddress parameters. You must supply at least one of these parameters. If you provide more than one of these parameters, we retrieve the Subscriber using one of the values and validate that the other values match the retrieved Subscriber. If they don't match, an error returns.

If the SubscriberKey permission is turned on and you supply the EmailAddress parameter, you must supply either the SubscriberID or the SubscriberKey.

### Job Context

The Job Context is defined by the JobID, ListID and BatchID parameters. These values are used to determine which Job the UnsubEvent is tracked against. The subscriber is also unsubscribed from the List that the Job was sent to. You don't need to supply all three values. The system looks up any missing values using the following rules:

1.  If the JobID is supplied, we can lookup a missing ListID and/or BatchID.

2.  If the ListID is supplied, we can lookup a missing JobID and/or BatchID.

    1.  If the JobID is missing, we use the most recent JobID that the subscriber was sent to.
    2.  This may not be the Job that the Subscriber is acting upon.

3.  If only the BatchID is supplied, we can’t lookup the remaining information and the job context isn't defined.

If the job context can’t be established because you didn't supply any of these parameters or only supplied the BatchID, the UnsubEvent isn't created. The subscriber is also Master Unsubscribed from the system instead of being unsubscribed from a particular list. Remove the ListID to address the All Subscribers list in an account.

### Unsub Reason

This is used to specify the reason the subscriber is being unsubscribed from the system. If the reason isn't supplied, the default value is used: Unsubscribed via Log Unsub Event Execute call

## Error Codes

Applicable error codes for this call range from 400 to 407 inclusive (Subscriber Validation) and 12012.

## Sample Code

Use this SOAP envelope as a guide for creating your own code.

```
<soap-ENV:Body>
    <ExecuteRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
        <Requests>
            <Name>LogUnsubEvent</Name>
            <Parameters>
                <Name>SubscriberID</Name>
                <Value>123456</Value>
            </Parameters>
            <Parameters>
                <Name>SubscriberKey</Name>
                <Value>Key for username@example.com</Value>
            </Parameters>
            <Parameters>
                <Name>EmailAddress</Name>
                <Value>help@example.com</Value>
            </Parameters>
            <Parameters>
                <Name>JobID</Name>
                <Value>18099</Value>
            </Parameters>
            <Parameters>
                <Name>ListID</Name>
                <Value>17914</Value>
            </Parameters>
            <Parameters>
                <Name>BatchID</Name>
                <Value>0</Value>
            </Parameters>
        </Requests>
    </ExecuteRequestMsg>
</SOAP-ENV:Body>
```

The response contains a request ID.

```xml
<soap:Body>
<ExecuteResponseMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
    <OverallStatus>OK</OverallStatus>
    <RequestID>038cce1e-68fe-4201-9062-1bc810dffdf5</RequestID>
    <Results>
        <StatusCode>OK</StatusCode>
        <StatusMessage>Event posted</StatusMessage>
    </Results>
</ExecuteResponseMsg>
</soap:Body>

```

## Related Items

- [Execute Method](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/execute.md)
- [Error Codes](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/error_codes.md)
