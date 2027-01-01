---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7e90fd93de24fdb3349b34fc9ac9e5121d6a97f83f0126ce77493de81f41427
title: Get to Know How Health Cloud’s Assessment Generation Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessment_generation_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessment_generation_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26a7be23330b379a10c5caf9460aac5dc0b523fdac5f74e56051d57c1417848e
description: Assessment Generation uses the power of Einstein generative AI to digitize the questions in the source document and enhances user experience by eliminating the need for a manual review of the entire document. Assessment Generation also aids in the reuse of the generated questions for crafting diverse healthcare assessments.
products:
  - Health
release: "264"
---
# Get to Know How Health Cloud’s Assessment Generation Works

Assessment Generation uses the power of Einstein generative AI to digitize the questions in the source document and enhances user experience by eliminating the need for a manual review of the entire document. Assessment Generation also aids in the reuse of the generated questions for crafting diverse healthcare assessments.

When you upload a document, Einstein generative AI works in the background to swiftly extract crucial information and create comprehensive question records that capture the essential fields and details. Let’s see a high-level overview of what occurs during the Assessment Generation process.

Einstein generative AI:

- Scans the uploaded document, extracts the text, and creates the OcrDocumentScan Result record with the transformed text.
- Uses the text to build the prompt, sends it to Einstein for processing, and waits for a response.
- Creates the AI Natural Language Process Result record to track the response for the overall process request sent to Einstein.
- Chunks the extracted text into smaller segments depending on the request size.
- Creates the AI Natural Language Process Chunk Result records to track the response for each chunk record sent to Einstein.
- Processes each chunk record in a queue and receives the JSON response from Einstein.
- Uses the JSON response to create the required Assessment Question, Assessment Question Version, and Assessment Question Source Document records.
- Updates the status of the AI Natural Language Process Result and AI Natural Language Process Chunk Results records to Completed.

#### See Also

- [_Salesforce Help_: Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&type=5&language=en_US)
- [_Salesforce Help_: Discovery Framework and Assessments](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_setup_and_configure_discovery_framework.htm&type=5&language=en_US)
- [_Salesforce Help_: Considerations for Working with Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_considerations_for_creating_questions.htm&type=5&language=en_US)
- [_Salesforce Help_: Provide Assessments to Analyze a Patient's Health](https://help.salesforce.com/s/articleView?id=ind.provide_assessments_to_analyze_patient_s_health.htm&type=5&language=en_US)