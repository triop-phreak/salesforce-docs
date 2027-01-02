---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ca5f8ce9c457db4b405623eb496ad612230c403282248372473b63a682552cf4
title: Reviewing Processed Documents
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/idp/reviewing-processed-documents.md
canonical_url: https://docs.mulesoft.com/idp/reviewing-processed-documents
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7ee4f8c584e1cfe0e01b7f4d16e199785ec7aea5ca956e1248589191a893cdfd
description: MuleSoft Documentation Site
products:
  - IDP
latest: true
---
---
product: IDP
---

# Reviewing Processed Documents

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After processing a document, IDP queues it for review if:

- At least one field marked as _visible_ shows a confidence score lower than the configured
  threshold.

- At least one field marked as _visible_ and _required_ is missing or could not be extracted.

In this case, a user must review the document to verify the values for the conflicting fields. After
you submit the review, the status of the extraction changes to `SUCCEEDED`. If you dismiss the
review instead, the status changes to `DISMISSED` and the extraction isn’t approved.

If documents go to review because optional fields are blank, see
[Prevent Unnecessary Reviews for Blank Optional Fields](#empty-values).

## Before You Begin

Before you can review a document, ensure that:

- You are assigned as a reviewer in the corresponding document action.

## Review and Correct Extracted Values

To review the results of a processed document:

1.  In the navigation panel, click **Review Tasks**.

2.  Click the name of the document to review.

3.  In the **Results** panel, verify the values extracted from each field.

    During this step, you can modify the values that require adjustment.

    IDP highlights fields in yellow when the extracted values have a confidence score below the
    configured threshold.

4.  After reviewing all values, click **Submit This Page**.

    If there are more than one results page, click **Submit and Next** and continue the process
    until you review all pages.

## Dismiss Review Tasks Without Approving the Results

Dismiss a review task to reject the extracted results of a document without approving or submitting
them. When you dismiss a review, IDP changes the status of the execution to `DISMISSED` and doesn’t
submit the extracted results. If you defined a callback URL for the execution, IDP calls it to
notify that the review was dismissed.

You can dismiss one or multiple review tasks at a time.

> [!WARNING] You can’t undo this action. To process a dismissed document again, resubmit it as a new
> execution. Resubmitting the document creates a new execution and consumes additional credits. A
> dismissed execution remains billable and consumes Automation Credits.

### Dismiss a Single Review Task

1.  In the navigation panel, click **Review Tasks**.

2.  Click the name of the document whose review you want to dismiss.

3.  Click **Dismiss Review**.

4.  In the confirmation message, confirm that you want to dismiss the review.

### Dismiss Multiple Review Tasks

1.  In the navigation panel, click **Review Tasks**.

2.  Select the checkbox next to each review task you want to dismiss.

    To select all the tasks loaded on the page, select the **Select all** checkbox.

    > [!NOTE] **Select all** selects only the tasks that are currently loaded on the page, not all
    > the available tasks. To load and select more tasks, scroll down the list.

3.  Click **Dismiss**.

4.  In the confirmation message, click **Dismiss** to confirm.

## Prevent Unnecessary Reviews for Blank Optional Fields

When a model doesn’t find a value for a field, it can return an empty string (`""`) or `null`. IDP
treats these outputs differently when it decides whether to queue a document for review:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Model Output</th><th>Confidence Score</th><th>Effect on Review</th></tr></thead><tbody><tr><td><p>Empty string (<code>""</code>)</p></td><td><p>0%</p></td><td><p>Any configured threshold greater than 0 is not met, so IDP queues the document for review, even if the field is optional.</p></td></tr><tr><td><p><code>null</code></p></td><td><p>Not scored</p></td><td><p>Doesn’t trigger a review for a visible, optional field.</p></td></tr></tbody></table>

Models, such as the Einstein OpenAI GPT-5.x models, might return an empty string for optional fields
that don’t appear in the document. In this case, documents are sent to **Review Tasks** even though
the extraction is correct.

To reduce unnecessary reviews:

- In the prompt for each optional field, instruct the model to return `null` when the value is
  absent. For example, `If the value isn’t in the document, return null.`

- Avoid instructions such as `return an empty response` or `leave the field blank`, which can lead
  the model to return an empty string.

Model output can vary between runs. Before you change confidence thresholds, test prompt changes
against a representative set of real documents, including documents where optional fields are blank.
For more guidance, see [Handle Optional Fields](https://docs.mulesoft.com/idp/data-extraction-best-practices#optional-fields) and
[Confidence Scores by Model](https://docs.mulesoft.com/idp/supported-models#confidence-scores).

## See Also

- [Processing Documents and Retrieving Results With the API](https://docs.mulesoft.com/idp/automate-document-processing-with-the-idp-api)

- [Processing Documents and Retrieving Results With RPA](https://docs.mulesoft.com/idp/automate-document-processing-with-rpa)

- [Adding Reviewers](https://docs.mulesoft.com/idp/adding-reviewers)
