---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4352c848d407a9dd5f1330e28189832fbe3522d1f8044f64de4e72a9c0882ef7
title: Contact Record Sync with Amazon Connect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-ctr-sync.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-ctr-sync.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0166f4829338f76e68d13a8975a3c7f90497cdfcd532ef77f4de97f374ba9fc
products:
  - Service Cloud Voice
---

# Contact Record Sync with Amazon Connect

By default, contact record (previously called contact trace record or CTR) data is automatically stored in Voice Call records, allowing your Amazon Connect instance to stay in sync with Salesforce.

-   **[Retry Contact Record Sync for Voice Call Records](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-ctr-retry.md)**  


    Amazon Connect contact record (previously called contact trace record or CTR) data is stored automatically in Voice Call records through data synchronization. Sometimes this sync doesn’t occur, and it isn’t always possible to access contact record data in Amazon Connect after the call. Back up contact record data to a separate Amazon S3 bucket, then check for Voice Call records that don’t have contact record data, and then resync the contact record data to your org using the backup data.

-   **[Disable Contact Record Sync for Voice Call Records ](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-disable-ctr-sync.md)**  


    When a contact record (previously called contact trace record or CTR) is created in Amazon, the CTRDataSyncFunctionLambda Lambda function invokes the UpdateVoiceCallRecords function, synchronizing contact record data to a VoiceCall object. However, there are times when you don’t want to sync the contact record data between your Amazon Connect instance and Salesforce. For example, during a phased rollout, automatic synchronization can cause redundancies. In these cases, disable contact record sync.


