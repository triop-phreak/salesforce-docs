---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83363470d00d540bb13e3de1c2c78a1cbfc6ee44442bc1adc1ee4efeca5f619a
title: Async Process Step Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_process_step_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_process_step_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 018be989d4cd066e050c4f3daa45c3f4f337ca2e09b5fbc972dcdc93e6ac7063
description: To view the process step details, click the specific step under the Async Process Details section.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Async Process Step Details

To view the process step details, click the specific step under the Async Process Details section.

- The Technical Message may have information if the error happens before an Async Process Job is created or if a technical message is returned by the FinishProcess or if it’s an important error that stops the Async Engine. Otherwise, the Async Process Job has the most details.
- The payload given to the StartProcess is split from the payload that is given to the ExecuteProcess and FinishProcess. Use those fields when copying the input payload. For more information, see [Async Process Job Details](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_process_job_details.htm&release=264.0.0&type=5 "To track and debug processes, you can review the job details for an async process, such as the status code for errors, error messages, and processed items.")).

![Async Process Step example record details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/async_process_step_details.png)