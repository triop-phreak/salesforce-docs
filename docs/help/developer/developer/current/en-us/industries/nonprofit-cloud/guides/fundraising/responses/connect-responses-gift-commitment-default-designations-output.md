---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c926f21e69edfa37ecf92803845ee99644e6e19abfa14a1dc992b913d76d3c2a
title: Gift Commitment Default Designations Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/responses/connect-responses-gift-commitment-default-designations-output.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-gift-commitment-default-designations-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 283f78729ef0c65c9cd3e1281b5ef0976ae7eb7b787545f6bc1945d350eb7e81
products:
  - Nonprofit
---

# Gift Commitment Default Designations Output

Output representation of a list of default designations associated with a gift commitment.

## JSON Example



```nolang
{
   "commitmentDefaultDesignations":[
      {
         "designationId":"6idRM000000000LYAQ",
         "percent":100
      },
      {
         "designationId":"6gaxx000004WhULAA0",
         "percent":50
      }
   ]
}
```

## Properties

| Property Name                   | Type                                                                                                                          | Description                                                          | Filter Group and Version | Available Version |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------ | ----------------- |
| `commitmentDefaultDesignations` | [Gift Commitment Default Designation Record Output](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-gift-commitment-default-designation-record-output.md)[] | List of default gift designations associated with a gift commitment. | Small, 59.0              | 59.0              |
