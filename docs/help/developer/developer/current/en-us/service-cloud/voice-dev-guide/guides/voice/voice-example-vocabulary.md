---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b709e6e08dd34e8e874651b8223a5c24ce65b020bc749ef1d7c5db99b89feb6
title: Improve Amazon Transcribe's Transcription Accuracy with Custom Vocabulary and Filters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-example-vocabulary.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-vocabulary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffd8a000f4bfdd69636dfcc9a4bf5c34eacd70565f6215312bcc72fd9a43686c
products:
  - Service Cloud Voice
---

# Improve Amazon Transcribe's Transcription Accuracy with Custom Vocabulary and Filters

Use a custom vocabulary to ensure that your transcript displays terms with the correct spelling and capitalization. Use vocabulary filters to filter or mask unwanted content, like profanity.

|                                 |            |
| ------------------------------- | ---------- |
| **Ease of Implementation**      | Easy       |
| **Estimated Time to Implement** | 30 minutes |

## Prerequisites

To implement this use case, you need either the AWS root user or AWS administrator credentials.

## Step 1: Set Up Custom Vocabularies and/or Vocabulary Filtering in Amazon Transcribe

![Amazon Transcribe](https://developer.salesforce.com/media/voice-dev-guide/voice_amazon_transcribe_vocab.png)

- To process speech more accurately, set up your [custom vocabulary](https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html) in Amazon Transcribe. This feature is useful for domain-specific terminology.
- To mask or remove words that you don’t want to appear in the transcription, set up [vocabulary filtering](https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html) in Amazon Transcribe.

Be sure to record the name of the custom vocabulary and the name of the filter for the next step.

## Step 2: Modify the Contact Flows That Perform Transcription

The [kvsConsumerTrigger](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-kvsconsumertrigger.md) Lambda function, which is installed with Salesforce Voice, requires information about your vocabulary changes. This function starts the transcription process and is used by both inbound and outbound flows. Update these flows with additional parameters.

To update your flows, perform the following steps on all contact flows that use transcription:

1.  Find and edit any contact flow block that runs the [kvsConsumerTrigger](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-kvsconsumertrigger.md) Lambda function. This block should have the title **Invoke AWS Lambda function**.

    ![Invoke block](https://developer.salesforce.com/media/voice-dev-guide/voice_transcribe_flow_invoke_block.png)

    To verify that you’ve selected the correct block, check that it ends with the string **kvsConsumerTrigger**.

    ![Invoke details](https://developer.salesforce.com/media/voice-dev-guide/voice_transcribe_flow_invoke_detail.png)

2.  If you have a custom vocabulary, add a `vocabularyName` parameter to this block with the name of your custom vocabulary that you created earlier.

    ![Custom vocabulary](https://developer.salesforce.com/media/voice-dev-guide/voice_transcribe_param_custom_vocab.png)

3.  If you have vocabulary filtering in place, add a `vocabularyFilterName` parameter to this block with the name of your vocabulary filter that you created earlier. Also, add a `vocabularyFilterMethod` parameter with one of the following values: `mask` or `remove`. `mask` replaces the term with asterisks. `remove` removes the term from the transcript. If no `vocabularyFilterMethod` parameter is provided, the behavior defaults to `mask`.

    ![Vocabulary filter](https://developer.salesforce.com/media/voice-dev-guide/voice_transcribe_param_vocab_filter.png)

4.  Save the block and contact flow, and then publish your contact flow.

## Test This Example

To test this example, perform an inbound call and review the transcript that appears. The transcript should reflect your filters and custom vocabulary.

**See Also**

- [_Amazon Transcribe:_ Custom vocabularies](https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html)
- [_Amazon Transcribe:_ Vocabulary filtering](https://docs.aws.amazon.com/transcribe/latest/dg/vocabulary-filtering.html)
