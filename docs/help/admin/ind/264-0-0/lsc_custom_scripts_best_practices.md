---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d636672cb02ae6b392b4a2f103ef1762ef7c62eeeac29d337837c74a09c09e6b
title: Best Practices for Life Sciences Custom Scripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90cdbd57da9bbbdbb1ba315034e7c078de9e4bb2955d7eccff7353c53d6b2844
description: Follow these best practices when you create custom scripts for Life Sciences Customer Engagement.
products:
  - Life Sciences
release: "264"
---
# Best Practices for Life Sciences Custom Scripts

Follow these best practices when you create custom scripts for Life Sciences Customer Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Asynchronous Calls

Database queries are synchronous on the Life Sciences Cloud mobile app but asynchronous on desktop (web). To support asynchronous calls, enclose each validation in an `async` function.

```javascript
(() => {
    async function inquiryQuestionsValidation() {
        try {
            let inquiryQuestions = await db.query(
                "InquiryQuestion",
                await new ConditionBuilder(
                    "InquiryQuestion",
                    new FieldCondition("InquiryId", "=", getRecordId(record))
                ).build(),
                ["Id", "Name"]
            );

            if (
                inquiryQuestions === null ||
                inquiryQuestions === undefined ||
                inquiryQuestions.length === 0
            ) {
                return {
                    title: "No Inquiry Questions Found",
                    status: "error",
                };
            }

            return {
                title: "Inquiry Questions Added",
                status: "success",
            }

        } catch(error) {
            return {
                title: "Caught Exception During Inquiry Questions Validation",
                status: "error"
            }
        }
    }

    function getRecordId(record) {
        let recordId = record.stringValue("Id");
        return recordId ? recordId : record.stringValue("uid");
    }

    return [inquiryQuestionsValidation()];
})();
```

## Database Queries

- To improve performance, always specify fields in database queries.
- Rather than making multiple WHERE clause queries to the database, filter queries in the JavaScript instead.

## Error Handling

To make sure that you “catch” JavaScript errors, use a `Try-Catch` block in all validation functions in custom scripts. Otherwise, when JavaScript errors occur, validation rules don’t show in the UI.

If `enableAccessErrors()` is called before running a function to retrieve field values, the function returns a JavaScript error for the inaccessible field. If an error occurs but a `Try-Catch` block doesn't catch it:

- On desktop, users see only a field access error for checklist and validation scripts.
- On the Life Sciences Cloud mobile app, users see a field access error for checklist scripts, but validation scripts fail.

## Testing

Because errors can sometimes occur in only one environment, we recommend testing custom scripts on desktop and in the Life Sciences Cloud mobile app.

## Custom Settings

Custom Settings created from Setup aren’t downloaded or evaluated on the Life Sciences Cloud mobile app. Therefore:

- Validation bypass logic using Custom Settings works on the web but fails silently on mobile with no error message.
- Custom Permissions in validation formulas don't trigger on mobile.
- Server-side validation rules on the Visit object aren't enforced during iPad record submission.

To resolve these issues, enforce all validation and bypass logic with a client-side Visit Validation Script using only data available on-device at run time. For related records, use record.getContextData instead of queries. Field names can be lower case on mobile; therefore, normalize casing in custom scripts.