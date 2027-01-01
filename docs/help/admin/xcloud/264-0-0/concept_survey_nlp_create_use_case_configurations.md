---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f342ac0656afbf09df2521d2f09549a343491f1e8459e25ec67afea8614f6b8
title: Create Use Case Configurations for Entity and Keyphrase Extraction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/concept_survey_nlp_create_use_case_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.concept_survey_nlp_create_use_case_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3fb4e1cbaa0aa92b38b6e73ac8afc5711834cea5e7ef443d568a6204c129018
description: Create Use Case Configurations for extracting entities and keyphrases from a document.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create Use Case Configurations for Entity and Keyphrase Extraction

Create Use Case Configurations for extracting entities and keyphrases from a document.

Before you set up the use case configurations, ensure that your AWS account has Amazon Comprehend.

1. From Setup, in the Quick Find box, enter Industries AI Setup, and then select **New Use Case Configuration**.
2. Select **AWS Entity Extraction** or **AWS Keyphrase Extraction** as the configuration type, based on the service you require.
3. Enter a configuration label and description.
4. Click **Save and Continue**.
5. To link your AWS account, click **Set Up** and then accept the terms and conditions.
6. Select the Named Credential that you created or click the link to create a Named Credential. For more information on creating a Named Credential, see [Named Credentials and External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_named_creds_and_ext_creds.htm&type=5&language=en_US).
7. To activate the use case configuration, click **Activate** and then confirm the action on the confirmation window.

Similarly, you can create multiple use case configurations for entity and keyphrase extraction. However, for a specific service, you can activate only one configuration at a time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note Activate keyphrase extraction and entity extraction separately. You have the option to use either one or both services.