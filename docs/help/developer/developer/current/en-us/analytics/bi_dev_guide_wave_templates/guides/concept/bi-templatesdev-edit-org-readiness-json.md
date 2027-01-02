---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da8504f987ba960206e6595635141f04207b79e1f219dd8165bf73d94c6841ba
title: Edit org-readiness.json
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_wave_templates/guides/concept/bi-templatesdev-edit-org-readiness-json.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-edit-org-readiness-json.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0380d10ffacd5b3b1c2538f222d4fcaf0ebdad259ef01a335ba011041473ea8
products:
  - CRM Analytics
---

# Edit org-readiness.json

The `org-readiness.json` file configures the validations to run on a user org to ensure it can create an app successfully.

The org readiness file defines the values to use for validation, the template requirements for the org with success and failure messages to display to the user, and the validation definitions. The evaluated result of each `definition` is stored in the template context as `Readiness['<definition_name>']`.

```nolang
{
  "values" : {
    "Sentiment_Analysis_transformField": {
       "sobjectName": "Case",
       "fieldName": "Description"
     },
     "Sentiment_Analysis_dataset_sourceObjectAdditionalFields" : [ ]
  },
  "templateRequirements": [
    {
      "expression": "${Readiness['Total Accounts'] > Variables.MinimumNumberOfAccounts}",
      "type": "SobjectRowCount",
      "successMessage": "Congratulations! The expected number of accounts matched!",
      "failMessage": "Sorry, you don't have enough accounts, you need at least ${Variables.MinimumNumberOfAccounts} accounts in your org.",
      "tags": [ "Account" ],
      "image": { "name": "sales.png" }
    }
  ],
  "definition": {
    "Total Accounts": {
      "type": "SobjectRowCount",
      "sobject": "Account"
    }
  }
}
```

**See Also**

- [org-readiness.json Attributes](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/reference/bi-templatesdev-org-readiness-json-attributes.md)
