---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4908ac5a73d48756501513eeac0d1876b8535f60cd78afed0240ad5f557ec14e
title: Replace Open CTI with Salesforce Voice with Amazon Connect (Path 3)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cti_migrate_voice_amazon.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cti_migrate_voice_amazon.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0900a376545e9ac018611e01e4cd7e47e97436ffb89164d069ca4b4ca42cfa4
description: Learn how to migrate from Open CTI to Salesforce Voice with Amazon Connect, where Salesforce provisions and manages the Amazon Connect instance on your behalf. This migration path is ideal if you don't have an existing AWS account or prefer that Salesforce handle the telephony infrastructure.
products:
  - Service Cloud
release: "264"
---
# Replace Open CTI with Salesforce Voice with Amazon Connect (Path 3)

Learn how to migrate from Open CTI to Salesforce Voice with Amazon Connect, where Salesforce provisions and manages the Amazon Connect instance on your behalf. This migration path is ideal if you don't have an existing AWS account or prefer that Salesforce handle the telephony infrastructure.

In this path, Salesforce provisions an Amazon Connect instance in a Salesforce-owned AWS account. You interact with telephony configuration through Salesforce setup screens, not the AWS console.

**What You Keep**

In this migration path, you keep:

- Your phone numbers, which can be ported into the Salesforce-managed Amazon Connect instance
- Your IVR logic, which you can recreate in Amazon Connect contact flows
- Your call recording requirements — Salesforce provides recording storage options

**What Changes**

Here's what changes when you migrate:

- You no longer manage an AWS account. Salesforce owns and operates the Amazon Connect instance.
- Telephony billing moves from your AWS bill to your Salesforce contract.
- The rep UI, presence, and routing move from the Open CTI adapter to Omni-Channel and the Salesforce Voice softphone.
- AWS console access is not available. All telephony configuration is done through Salesforce setup.

1. Check the [Salesforce Voice Setup Prerequisites](https://help.salesforce.com/s/articleView?id=service.voice_setup_prereqs.htm&language=en_US).
2. [Set up Salesforce Voice with Amazon Connect](https://help.salesforce.com/s/articleView?id=service.voice_turn_on_parent.htm&language=en_US) in your Salesforce org.
3. Complete the shared migration steps documented in [Shared Steps for Open CTI Migration](https://help.salesforce.com/s/articleView?id=service.cti_migrate_shared.htm&release=264.0.0&type=5 "If you're migrating from Open CTI to another Voice solution from Salesforce, complete these steps regardless of your migration path.").
4. Recreate your IVR contact flows in the Salesforce-managed Amazon Connect instance.
    
    You can access the Amazon Connect contact flow editor through the Contact Center page in Salesforce Setup. If you have existing contact flow exports from a previous Amazon Connect instance, you can import them.
5. Port your existing phone numbers to the Salesforce-managed Amazon Connect instance.
    
    Work with your telephony carrier and your Salesforce account team to initiate the porting process. Number porting timelines vary by carrier and region. Maintain your existing Open CTI setup until porting is complete.

**Roadblocks to Watch For**

When following this migration path, watch out for these issues.

- **Custom AWS Lambda integrations:** If your existing Open CTI adapter calls AWS Lambda functions in your own account for CRM lookups or custom logic, you'll need to recreate that logic in Omni-Channel flows or Salesforce Apex, since you won't have access to the AWS console in the Salesforce-managed instance.
- **Complex IVR flows:** Large or deeply nested Amazon Connect contact flows take time to recreate. Plan for a thorough review and testing cycle in a sandbox Contact Center before cutover.
- **Phone number porting timelines:** Number porting can take two to four weeks depending on your carrier. Factor this into your cutover plan and avoid scheduling the migration too close to high-volume periods.
- **Recording storage:** Salesforce Voice stores recordings in a Salesforce-managed S3 bucket. If you have compliance requirements around recording storage location, confirm the region and access model with your Salesforce account team before you start.