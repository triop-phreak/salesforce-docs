---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84def7fa4d95fc9a986026f3a0dffd3c68affd4dd23e655fb023f6c746a2f996
title: Scheduling a DocuSign Job to Poll for Document Signed Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_scheduling_a_docusign_job_to_poll_for_document_signed_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_scheduling_a_docusign_job_to_poll_for_document_signed_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 997668cdc2d5ac04fea9fd7c95621174cea5a776f3e1c7d6afe716b4840e3177
description: Vlocity Contract Lifecycle Management provides an Apex class called ContractEnvelopeStatusScheduler that you can schedule to poll DocuSign for statuses of envelopes submitted as part of the eSignature process. If you schedule this class from the Salesforce UI, it can only be scheduled every hour (this is intended Salesforce behavior). However, you can schedule the class from the Developer Console at more frequent intervals. Since DocuSign places its own 15-minute minimum interval requirement in between two successive calls, the following example shows how to schedule using schedulers that run 15 minutes apart, so that four jobs are run every hour. You can run this with less number of schedulers if you want to poll DocuSign less frequently.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Scheduling a DocuSign Job to Poll for Document Signed Status

Vlocity Contract Lifecycle Management provides an Apex class called `ContractEnvelopeStatusScheduler` that you can schedule to poll DocuSign for statuses of envelopes submitted as part of the eSignature process. If you schedule this class from the Salesforce UI, it can only be scheduled every hour (this is intended Salesforce behavior). However, you can schedule the class from the Developer Console at more frequent intervals. Since DocuSign places its own 15-minute minimum interval requirement in between two successive calls, the following example shows how to schedule using schedulers that run 15 minutes apart, so that four jobs are run every hour. You can run this with less number of schedulers if you want to poll DocuSign less frequently.

It is a DocuSign API limitation that only allows polling of its resources at a 15-minute interval or more. The job will create four apex job schedulers that are 15 minutes apart. Therefore, the DocuSign status poll can only occur at every 15-minute interval and it cannot occur at a lesser interval than that.

Attention If a significant number of envelopes are updated simultaneously within the same timeframe, the ContractEnvelopeStatusScheduler scheduled job, which is responsible for updating the contract document envelope status, may fail. For example, the Contract Document Envelope status will remain as "Sent" instead of changing to "Completed" when the recipient signs the contract using the DocuSign e-signature functionality. Similarly, the Contract Document Envelope status may also remain as "Sent" instead of changing to "Voided" after the sender clicks "Revoke Signature". To resolve this, manually click the "Update Envelope Status" vlocity action to retrieve the updates from DocuSign for each individual envelope. The Update Envelope Status button is only available when the status of the contract is "Awaiting Signature".

1. From the **User** menu, choose **Developer Console**.
    
    The Force.com Developer Console window opens.
2. From the **Debug** menu, choose **Open Execute Anonymous Window**.
    
    The Enter Apex Code dialog box opens.
3. Paste the following code into the Enter Apex Code dialog box:
    
    ```
    vlocity_cmt.ContractEnvelopeStatusScheduler envelopeScheduler = new vlocity_cmt.ContractEnvelopeStatusScheduler();
    System.schedule('Update Docusign Envelope Job 1', '0 0 * * * ?', envelopeScheduler);
    System.schedule('Update Docusign Envelope Job 2', '0 15 * * * ?', envelopeScheduler);
    System.schedule('Update Docusign Envelope Job 3', '0 30 * * * ?', envelopeScheduler);
    System.schedule('Update Docusign Envelope Job 4', '0 45 * * * ?', envelopeScheduler);
    ```
4. Select the statement.
5. Click **Execute Highlighted**.
6. Close the Developer Console.