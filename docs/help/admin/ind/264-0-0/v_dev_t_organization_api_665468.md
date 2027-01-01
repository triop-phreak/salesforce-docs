---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d8bde789723d0d1627b88bf72b7117e494596fbd4c0a92f2693023c64ba6b32
title: Organization API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_organization_api_665468.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_organization_api_665468.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1aec8176ab2d459a6c6e245406b3f2996f8d0d1532c0db1e7e21cfd6554794a
description: Returns the current organization information.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Organization API

Returns the current organization information.

```
GET /v1/organization
```

The Organization API provides information about the Salesforce organization (org), which is useful for mobile and web client applications.

**Package**

- Communication (vlocity\_cmt)
- Vlocity Health (vlocity\_ins)
- Insurance (vlocity\_ins)
- Government (vlocity\_ps)

**Parameters**

None

**Resource Information**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60355e86">
            <p style="margin-bottom:0;">Response
              Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60355e92">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d60355e86 ">
            <p style="margin-bottom:0;">Resource
              URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d60355e92 ">
            <p style="margin-bottom:0;">GET
              /services/apexrest/{namespace}/v1/organization</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

```
GET 
/services/apexrest/vlocity_cmt/v1/organization
```

**Example Response**

```
{
   "trialForceExpirationDate": null,
   "organizationName": "Vlocity",
   "organizationId": "00D37000000IhEZEA0",
   "locale": "en_US",
   "isTrialForceOrg": false,
   "installedPackage": "Insurance",
   "enableVlocityLicenseCheck": true
}
```