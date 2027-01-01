---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 592ffd8c87d1a2f131ccd118c21bdde80d0a163e5f27a7a478b0c764baff9aa9
title: Privacy Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_security_privacy_center.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_privacy_center.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 194eb00f7faaf17ef081719a84ace12cd7fcd486ec1e96267c48713ea744842a
description: Explore Privacy Requests as a new way to fulfill Right to Be Forgotten (RTBF) requests from your customers. Additionally, you can now ignore object processing errors, bypass automations at the object or policy level, and manually customize batch sizes to optimize privacy policy job performance
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Privacy Center

Explore Privacy Requests as a new way to fulfill Right to Be Forgotten (RTBF) requests from your customers. Additionally, you can now ignore object processing errors, bypass automations at the object or policy level, and manually customize batch sizes to optimize privacy policy job performance

- **[Delete Records in Your Org and Data 360 with Privacy Requests](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_privacy_center_privacy_requests.htm&release=260&type=5)**  
    When fulfilling Right to Be Forgotten (RTBF) requests from your customers, you can now delete records across your Salesforce org and Data 360 with a single, integrated solution. Use Privacy Requests to find and selectively delete records for a data subject. Easily search for records using flexible criteria, see record details and relationships, and make informed decisions about data deletion.
- **[Ignore Errors While Processing Records](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_privacy_center_ignore_errors.htm&release=260&type=5)**  
    Configure your Privacy Center policies to ignore object processing errors. When errors are ignored, the job session continues to the next object on the policy instead of stopping completely. This option is useful if validations or business logic produce errors that you know are safe to ignore. Keep in mind that ignoring object processing errors can cause accidental data loss or modification.
- **[Bypass Automations While Processing Records](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_privacy_center_bypass_automations.htm&release=260&type=5)**  
    There’s a new way to bypass automations while processing records in Privacy Center. Instead of modifying individual triggers or validation rules, you can select a bypass setting at the object or policy level. This approach bypasses all triggers and validations for the selected objects on a policy, or for the entire policy.
- **[Customize Batch Sizes to Optimize Privacy Policy Jobs](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_privacy_center_batch_sizes.htm&release=260&type=5)**  
    Improve privacy policy job performance by manually specifying the number of records processed in each batch. By adjusting the batch size, you can help your jobs stay within governor limits and find the ideal balance between stability and speed.