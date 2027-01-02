---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3512269ed9aef9d30d79fc1453758ab39360bd94505f6f4b210c6e814910b796
title: Retrieve Picklist Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-retrieve-picklist-details.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-retrieve-picklist-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e57e97f339f6480963922e4abe8ba4bf4123327d1adfd3f2b1f12ae7cf17476
products:
  - Industry Solutions
---
# Retrieve Picklist Details

Retrieve the details of an individual picklist by specifying its ID in the resource URI.

- ```nolang
  GET v2/epc/picklists?ids={picklist_ID}
  ```

````

-   ```nolang
GET v2/epc/picklists/{picklist_ID}
````

::include{src="../../shared/section_c4a9c7bac1b1c3461cd6321e0d9b45d5.md"}
::include{src="../../shared/section_f4aae7597a305f61eb26e222eb094412.md"}
::include{src="../../shared/section_e19c74036499bf2a717d7fc5a0852bcd.md"}
::include{src="../../shared/section_0fcf481610065fd34ff442609bf2bba9.md"}
::include{src="../../shared/section_8dbb11b5b7cb6e771157050052d6eeed.md"}

## Resource Information

| Response Format | JSON                                                                 |
| --------------- | -------------------------------------------------------------------- |
| Resource URL    | `/services/apexrest/{namespace}/v2/epc/picklists?ids={picklist_ID} ` |

## Example Request

```nolang
GET v2/epc/picklists?ids=01t3h000001gyCFAAY

```

::include{src="../../shared/section_355474279fdce246da142f04768178c9.md"}
