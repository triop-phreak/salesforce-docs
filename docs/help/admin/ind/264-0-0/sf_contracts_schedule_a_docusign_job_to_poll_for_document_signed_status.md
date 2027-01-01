---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a4db841502f247eeb3a25de156036f73060a8c5eb2f6555ff226b94301a684a
title: Schedule a DocuSign Job to Poll for Document Signed Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_schedule_a_docusign_job_to_poll_for_document_signed_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_schedule_a_docusign_job_to_poll_for_document_signed_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee3711e4bbe8fa7ece3b4a2702857d4efced3ec9d77ed06bdaf8eb7d7482d0f4
description: Salesforce Contracts provides an Apex class called EnvelopeStatusScheduler that you can schedule to poll DocuSign for statuses of envelopes submitted as part of the e-signature process.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Schedule a DocuSign Job to Poll for Document Signed Status

Salesforce Contracts provides an Apex class called EnvelopeStatusScheduler that you can schedule to poll DocuSign for statuses of envelopes submitted as part of the e-signature process.

The envelope details are enqueued iteratively to our messaging framework which handles updating the envelope status one at a time which also has a retry mechanism in case of specific failures during status updates.

If you schedule this class from the Salesforce UI, it can only be scheduled every hour (this is intended Salesforce behavior). However, you can schedule the class from the Developer Console at more frequent intervals. Since DocuSign places its own 15-minute minimum interval requirement in between two successive calls, the following example shows how to schedule using schedulers that run 15 minutes apart, so that four jobs are run every hour. You can run this with less number of schedulers if you want to poll DocuSign less frequently.

It is a Docusign API limitation that only allows polling of its resources at a 15-minute interval or more. The job will create four apex job schedulers that are 15 minutes apart. Therefore, the Docusign status poll can only occur at every 15-minute interval and it cannot occur at a lesser interval than that.

1. From the User menu, choose **Developer Console**.
    
    The Force.com Developer Console window opens.
2. From the **Debug** menu, choose **Open Execute Anonymous Window**.
    
    The Enter Apex Code dialog box opens.
3. Paste the following code into the Enter Apex Code dialog box:
    
    ```java
    ind_docgen_api.EnvelopeStatusScheduler envelopeScheduler = new ind_docgen_api.EnvelopeStatusScheduler();
    System.schedule('Update Docusign Envelope Job 1', '0 0 * * * ?', envelopeScheduler);
    System.schedule('Update Docusign Envelope Job 2', '0 15 * * * ?', envelopeScheduler);
    System.schedule('Update Docusign Envelope Job 3', '0 30 * * * ?', envelopeScheduler);
    System.schedule('Update Docusign Envelope Job 4', '0 45 * * * ?', envelopeScheduler);
    ```
4. Select the statement.
5. Click **Execute Highlighted**.
6. Close the Developer Console.