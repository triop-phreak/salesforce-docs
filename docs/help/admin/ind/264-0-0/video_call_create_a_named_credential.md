---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d976138b19049f00ceecd6a69815d73aead1b849849dfd5cc0af8b29e0b9a23b
title: Create a Named Credential for Virtual Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/video_call_create_a_named_credential.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.video_call_create_a_named_credential.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 326d8138cc189a9aecbd7b46ad13ca79c510bf3c412e15bc7171361ef25fcc3c
description: Create a named credential to specify the URL of an AWS Chime callout endpoint and its required authentication parameters. Then specify the named credential as a callout endpoint to let Salesforce handle all authentication to AWS Chime.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Named Credential for Virtual Calls

Create a named credential to specify the URL of an AWS Chime callout endpoint and its required authentication parameters. Then specify the named credential as a callout endpoint to let Salesforce handle all authentication to AWS Chime.

The AWS Cloud Formation template creates a single Identity and Access Management (IAM) user with specific role and permissions defined by IAM policies. An IAM user is a resource (person or application) that can make AWS API requests using its credentials. Coordinate with the AWS admin who performed the AWS Cloud Formation setup to obtain the user's IAM access key and secret, as you need it when configuring the Salesforce Named Credential.

1. From Setup, in the Quick Find box, enter Named Credentials, then select **Named Credentials**.
2. Click ![Arrow button located to right of New.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-video_call-264-0-0-production-enus/ca02253d-ed2f-4839-9df4-161a9783eab5/video_call/images/actions_button.png) next to **New** and select **New Legacy**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-video_call-264-0-0-production-enus/ca02253d-ed2f-4839-9df4-161a9783eab5/images/icon_important.png)
    
    Important In Winter ’23, Salesforce introduced an improved named credential that is extensible and customizable. Virtual Calls currently requires the Legacy Named Credential.
3. Enter a label.
4. In the URL field, enter the base URL for REST endpoints. For example, enter https://service.chime.aws.amazon.com.
    
    This value is for informational purposes. Instead of using the value specified here, Salesforce determines the correct endpoint to use based on your region.
5. Leave the Certificate field blank.
6. Select **Named Principal** as the identity type.
7. Select **AWS Signature Version 4** as the authentication protocol.
8. Enter the AWS access key ID created during AWS setup.
9. Enter the AWS secret access key created during AWS setup.
10. Enter the appropriate AWS region for Amazon Chime Meeting control from us-west-2, ap-southeast-1, eu-central-1, or us-east-1.
    
    Choose the same region that the AWS admin chose when connecting AWS to Salesforce.
11. Enter Amazon Chime as the AWS service.
12. Ensure that the **Generate Authorization Header** is selected.
13. Save your changes.