---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b6e5cced7f0367b8d7594be071a32c0d0e36040fda2c4ecf240e01b648dd0d2
title: vpls360csr-GetCustomerDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360csr-getcustomerdetails.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-getcustomerdetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9259f4b7e18ac0685522c9bc929b6dfca33fc3b96fd05bd889265517933030cb
products:
  - Media
---



# vpls360csr-GetCustomerDetails

This Omnistudio Data Mapper is used in the agent console to extract account details based on the context ID of a customer interaction.

## Sample Input


```nolang
{
    "ContextId": "a1S4W000006A1ZyUAK"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|ContextId|Required|


## Sample Output


```nolang
{
  "Phone": "1231231231",
  "Name": "Jhonny Villiers",
  "MailingStreet": "abc",
  "MailingState": "abc",
  "MailingPostalCode": "123123",
  "MailingCity": "abc",
  "FirstName": "Jhonny",
  "Email": "jhn@test.com",
  "AccountStatus": "Active"
}
```

## Called By

-   Workflow: Agent console Get Profile Details for an Account


    -   Integration Procedure: vpls360csr_GetProfileDetails


