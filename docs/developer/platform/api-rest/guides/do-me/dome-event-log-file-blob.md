---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cacdbcf0f308586e076e329f1f57e531ca6afe2c1bddb462714ed50d4f5e922d
title: Get Event Monitoring Content from a Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/do-me/dome-event-log-file-blob.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/dome-event-log-file-blob.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 955d5e502741031f1b21a5d9a1ba3981822b01986a47d12e452f61ff1d8db5cf
products:
  - Salesforce Platform
---

# Get Event Monitoring Content from a Record

Use the sObject Blob Retrieve resource to retrieve BLOB data for a given record.

## Example

You can use REST API to retrieve BLOB data for event monitoring. Use a GET request similar to this:

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/sobjects/EventLogFile/0ATD000000000pyOAA/LogFile -H "Authorization: Bearer token"
```


## Example response body

Event monitoring content is returned in binary form. Note that the response content type won’t be JSON or XML because the returned data is binary.

```nolang
HTTP/1.1 200 OK
Date: Tue, 06 Aug 2013 16:46:10 GMT
Sforce-Limit-Info: api-usage=135/5000
Content-Type: application/octetstream
Transfer-Encoding: chunked
"EVENT_TYPE", "ORGANIZATION_ID", "TIMESTAMP","USER_ID", "CLIENT_IP",
"URI", "REFERRER_URI", "RUN_TIME"
"URI", "00DD0000000K5xD", "20130728185606.020", "005D0000001REDy",
"10.0.62.141", "/secur/contentDoor", "https-//login-salesforce-com/",
"11"
"URI", "00DD0000000K5xD", "20130728185556.930", "005D0000001REI0",
"10.0.62.141", "/secur/logout.jsp", "https-//MyDomainName-my-salesforce-com/00O/o",
"54"
"URI", "00DD0000000K5xD", "20130728185536.725", "005D0000001REI0",
"10.0.62.141", "/00OD0000001ckx3",
"https-//MyDomainName-my-salesforce-com/00OD0000001ckx3", "93"


```
