---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb3a19202b68eb8cc4f24a49ddf198d654006e9452b62c4264fe0262b383be4e
title: Decision Matrix Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/lookup-tables/actions-obj-decision-matrix.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/actions-obj-decision-matrix.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2034c6a486a527a729854f90cad24332613150d3275e2ec81aa30dff62aea561
products:
  - Industry Solutions
---

# Decision Matrix Actions

Invoke a decision matrix in a flow with the Decision Matrix Actions. A decision matrix is a user-defined table where you can look up an output based on the inputs you provide.

For example, you can look up a candidate’s eligibility to avail medical insurance in a decision matrix based on the candidate’s age and gender.

These actions are available in API version 55.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/custom/runDecisionMatrix/{UniqueName}`

Where `XX.X` is the latest API version.

**note:** The value of UniqueName is the unique identifier of the record, which is sourced from the name of a decision matrix.

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

Vary depending on the selected decision matrix.

## Outputs

Vary depending on the inputs of the selected decision matrix.

## Usage

- Sample Request

  - : Here’s an example POST request that has the inputs, such as, age and state:

    

    ```nolang
    {
       "inputs":[
          {
             "age":"25",
             "state":"NY"
          },
          {
             "age":"25",
             "state":"CA"
          },
          {
             "age":"",
             "state":"WA"
          }
       ]
    }
    ```

- Sample Response

  - : Here’s an example response that has the premium and tax values based on the inputs provided in the example request.

    

    ```nolang
    [
       {
          "actionName":"premiumTaxLookup",
          "errors":null,
          "isSuccess":true,
          "outputValues":{
             "premium":2400.0,
             "tax":200.0
          }
       },
       {
          "actionName":"premiumTaxLookup",
          "errors":null,
          "isSuccess":true,
          "outputValues":{
             "premium":2400.0,
             "tax":200.0
          }
       },
       {
          "actionName":"premiumTaxLookup",
          "errors":[
             {
                "statusCode":"REQUIRED_FIELD_MISSING",
                "message":"Missing required input parameter: age",
                "fields":[
                ]
             }
          ],
          "isSuccess":false,
          "outputValues":null
       }
    ]
    ```
