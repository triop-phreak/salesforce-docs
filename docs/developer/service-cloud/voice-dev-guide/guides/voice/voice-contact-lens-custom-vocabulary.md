---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5518e19d4ea206d82a59dc1a5f1f9accb776334aa50dee3202a6b1521fa892e
title: Improve Contact Lens Transcription Accuracy with a Custom Vocabulary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-contact-lens-custom-vocabulary.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-contact-lens-custom-vocabulary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bea50682df911a024d3f9329b3e1ef2750104957bc3e1f0d7e00c83eccd9798
products:
  - Service Cloud Voice
---

# Improve Contact Lens Transcription Accuracy with a Custom Vocabulary

Add one or more custom vocabularies to transcribe domain specific terminology correctly. Use it to fix the capitalization and spelling of domain-specific lingo and to mask text. To mask text, enter the term in the custom vocabulary file and display the term as \*\*\*.

|||
|-|-|
|**Ease of Implementation**|Medium|
|**Estimated Time to Implement**|30 minutes|

In this example, we show you how to add a custom vocabulary with Contact Lens.

## Prerequisites

To run through this example, create your custom vocabulary file first. To learn how to create a file, review the text and links on the screen when asked to upload the file.

## Step 1: Open Amazon Connect

To quickly access Amazon Connect, click **Telephony Provider Settings** in the Amazon contact center page.

![The contact center page shows the Telephony Provider Settings link.](https://developer.salesforce.com/media/voice-dev-guide/telephony_provider_settings_link.png)

## Step 2: Add a Custom Vocabulary

1.  In Amazon Connect, click **Analytics** | **Custom vocabularies**.
2.  In the Contact Lens Custom Vocabulary screen, click **Add custom vocabulary**.
3.  Enter the name and language of the custom vocabulary.
4.  Select **Choose a file**, and select the custom vocabulary file.

    ![Enter the name and language of the custom vocabulary.](https://developer.salesforce.com/media/voice-dev-guide/add_custom_vocabulary.png)

5.  Click **Save and upload**.
6.  Refresh the Amazon Connect page until the state shows Ready.
7.  Click **…** to the right of the custom vocabulary, and select **Set as default**.

    ![The State column in the Contact Lens Custom Vocabulary screen shows Ready.](https://developer.salesforce.com/media/voice-dev-guide/custom_vocabulary_ready.png)


## Test This Example

To test this example, perform an inbound call and review the transcript that appears. The transcript should reflect your custom vocabulary.

**See Also**  


-   [*Amazon Documentation:* Create a Custom Vocabulary Using a Table](https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary-create-table.html)

