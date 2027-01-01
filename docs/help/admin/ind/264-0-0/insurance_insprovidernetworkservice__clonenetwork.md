---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a92c84519a279331a9f655c07f337b4898424bfe0d5d4dae8fb93ed571118c4
title: InsProviderNetworkService:cloneNetwork
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insprovidernetworkservice__clonenetwork.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insprovidernetworkservice__clonenetwork.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8651a26a2d540fbd4bb90f8cb9a9a5d691de096c47ce4272f25b9219e4eac29e
description: Use this service in an OmniScript to clone a Provider Network.
products:
  - Insurance
release: "264"
---
# InsProviderNetworkService:cloneNetwork

Use this service in an OmniScript to clone a Provider Network.

This is helpful when you want to create a new Provider Network for a different region whose specifications are otherwise nearly identical to the specifications of an existing Provider Network.

Class: `InsProviderNetworkService`

Method: `cloneNetwork`

## How It Works

1. The service takes the `providerNetworkId` of the Provider Network to be cloned.
2. Creates a deep clone of the Provider Network, including all the network members and product relationships of the cloned network, and creates a new record ID for the clone.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d391286e87">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d391286e93">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d391286e87 ">
              <p style="margin-bottom:0;">
                <code>providerNetworkId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d391286e93 ">
              <p>
                <code>%theIdYouAreLookingFor%</code>
              </p>
              <p style="margin-bottom:0;">The Id of the
                Provider Network the service will clone.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service doesn't take an input JSON.

## Output JSON

The service returns the cloned Provider Network Id in the output JSON.

```

{
	"clonedId": a5R6F000000TZGwUAO,
	“errorCode”: "INVOKE-200",
	"error": "OK"
}
```