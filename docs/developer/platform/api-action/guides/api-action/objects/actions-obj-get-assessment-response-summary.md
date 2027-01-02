---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6351ee0eba08181193792a1e09755f8b7b5bb049b04d73c757a54804874f9768
title: Get Assessment Response Summary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-get-assessment-response-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-get-assessment-response-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bd6719c026b6f49348ea2871ae8e437aa34407e7e26e3d8077b2cf88581026b
products:
  - Salesforce Platform
---

# Get Assessment Response Summary

Get Assessment Response Summary makes it easy to use a flow to trigger server-side document generation by using Docgen.

In Discovery Framework, the responses from an assessment are stored in the AssessmentQuestionResponse object and the form metadata stays in Omniscript. You can use this invocable action to pass assessment summary data to the downstream processes. This invocable action provides a summary JSON that can be consumed in Docgen workflows to generate documents.

The Get Assessment Response Summary invocable action takes assessment ID as the input to get the OmniProcess ID, which is used to retrieve the OmniProcess elements. The assessment ID also retrieves the assessment response and merges the response with the OmniProcess elements to create an assessment summary response in JSON.

This object is available in API version 56.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v56.0/actions/standard/getAssessmentResponseSummary`

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`assessmentId`|ID|Required. The ID of the assessment record for which to summarize responses.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`assessmentResponseSummary`|string|A JSON string containing the summary assessment question texts and responses for the specified assessment record. The response summary structure follows the structure of the Omniscript.  If you turn on Multi-Language Data Translation for Discovery Framework, Salesforce translates the summary based on the `AssessmentLanguage` field on the Assessment record. Question labels are returned in the assessment language. For Multiselect, Radio, and Select questions, predefined option values are returned in the assessment language if translations are available. Free-text response values (Text, Text Area, Number) are returned exactly as entered and aren't translated.|

## Usage

**Sample Input**

When exposing the Get Assessment Response Summary invocable action in a REST API, you can use the following format to pass input, which includes the assessmentId and its value.

```apex
{
  "inputs" : [ {"assessmentId" : "0U3RO00000005FN0AY"} ]
}
```

**Sample Output**

In this example, the first line indicates the Omniscript type, subtype, and language. For each step, there are multiple questions that appear in the Omniscript. You can use this information in a downstream process, such as generation of PDF document by using Docgen capability.

```apex
  "KYC_Individual_English": {
    "Step1": {
      "label": "Identity Details",
      "value": {
        "LC_Survey_Question_2": {
          "label": "Full Name",
          "value": "Joe Smith"
        },
        "DateofBirth_m": {
          "label": "Date of Birth",
          "value": "Thu Jul 27 00:00:00 GMT 2000"
        },
        "Gender_m": {
          "label": "Gender",
          "value": "Female"
        },
        "EmailAddress_m": {
          "label": "Email Address",
          "value": "Joe.Smith@company.com"
        },
        "PAN": {
          "label": "PAN",
          "value": "QWEASDZXC"
        }
      }
    },
    "Step2": {
      "label": "Address Details",
      "value": {
        "Address_CorrespondenceAdd_Corporate": {
          "label": "Address of Correspondence",
          "value": "100 Some St, San Francisco, CA 12345, United States"
        },
        "Address_ContactDetails_Corporate": {
          "label": "Telephone/Mobile",
          "value": "1616111233"
        },
        "Alternate_Contact": {
          "label": "Alternate Mobile Number",
          "value": "1911212123"
        }
      }
    },
    "Step3": {
      "label": "Account Declaration",
      "value": {
        "Account_declaration": {
          "label": "I declare that I have following deposit accounts with your/
other bank's branches :",
          "value": [
            {
              "Bank": {
                "label": "Bank",
                "value": "Acme1"
              },
              "Branch": {
                "label": "Branch",
                "value": "Mission St"
              },
              "Type_of_Account": {
                "label": "Type of Account",
                "value": "Checking"
              },
              "Account_Number": {
                "label": "Account Number",
                "value": "12345678"
              }
            },
            {
              "Bank": {
                "label": "Bank",
                "value": "Acme2"
              },
              "Branch": {
                "label": "Branch",
                "value": "Mission St"
              },
              "Type_of_Account": {
                "label": "Type of Account",
                "value": "Savings"
              },
              "Account_Number": {
                "label": "Account Number",
                "value": "1234567890"
              }
            }
          ]
        }
      }
    },
    "Step4": {
      "label": "Declaration",
      "value": {
        "Declaration_m": {
          "label": "The customer declares and certifies that the information in this
form is true and correct. Any pre-filled sections of this form must be reviewed prior
 to signing and submitting, to ensure the information accurately conveys the new
account details.",
          "value": "true"
        }
      }
    }
  }
}
```

**Sample Output with Data Translation**

When you turn on Multi-Language Data Translation and a user submits the assessment in Spanish, the summary returns translated question labels and predefined option values. In this example, the question labels appear in Spanish, and Salesforce translates the Gender picklist value (`Female` becomes `Mujer`). Free-text values, such as Full Name and Email Address, remain exactly as entered.

```apex
  "KYC_Individual_Spanish": {
    "Step1": {
      "label": "Detalles de identidad",
      "value": {
        "LC_Survey_Question_2": {
          "label": "Nombre completo",
          "value": "Joe Smith"
        },
        "DateofBirth_m": {
          "label": "Fecha de nacimiento",
          "value": "Thu Jul 27 00:00:00 GMT 2000"
        },
        "Gender_m": {
          "label": "Género",
          "value": "Mujer"
        },
        "EmailAddress_m": {
          "label": "Correo electrónico",
          "value": "Joe.Smith@company.com"
        }
      }
    }
  }
}
```

