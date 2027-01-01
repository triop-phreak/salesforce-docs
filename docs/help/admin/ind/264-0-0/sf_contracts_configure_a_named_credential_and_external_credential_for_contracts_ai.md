---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3eab52acc79f6fbe689111c4f6f7b7641923b6566693840e964aff5bb94dd5fc
title: Configure a Named Credential and External Credential for Industries Einstein AI Extraction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_configure_a_named_credential_and_external_credential_for_contracts_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_a_named_credential_and_external_credential_for_contracts_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0164992190d3bb564c425233db9e3c61fb7f74e49de8b6e52b79a390ceee8e96
description: A named credential stores your AWS account information. You can create a named credential in Setup. To extract contract details using Contracts AI, you must first extract values such as access keys, account ID, ARN, and IAM role from your AWS account. Use these AWS values to create an external credential and named credential. Additionally, create and assign a permission set to users.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure a Named Credential and External Credential for Industries Einstein AI Extraction

A named credential stores your AWS account information. You can create a named credential in Setup. To extract contract details using Contracts AI, you must first extract values such as access keys, account ID, ARN, and IAM role from your AWS account. Use these AWS values to create an external credential and named credential. Additionally, create and assign a permission set to users.

Prerequisite: An active AWS account.

## See Also

[Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&type=5&language=en_US)

1. **[Extract the AWS Account ID and Access Keys](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_extract_aws_account_id_and_access_keys.htm&release=264.0.0&type=5)**  
    The 12-digit number known as the AWS account ID is a unique identifier for your AWS account. The AWS access keys are specific to a user. Create a user, and then use the access keys to create the external credential.
2. **[Extract the ARN Value for a User](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_extract_the_arn_value_for_a_user.htm&release=264.0.0&type=5)**  
    To extract the ARN value, use the same user you created to extract the access keys.
3. **[Attach a Role to a User](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_attach_a_role_to_a_user.htm&release=264.0.0&type=5)**  
    After you create a role and a user, attach the role to the user.
4. **[Create an External Credential and Named Credential](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_an_external_credential_and_named_credential.htm&release=264.0.0&type=5)**  
    To use Contracts AI for the extraction of contract details, create an external credential.
5. **[Create a Permission Set for External Credential Principal Access](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_ps_for_external_credential_principal_access.htm&release=264.0.0&type=5)**  
    Create a permission set for the external credential principal access and assign the permission set to the autoproc user and the admin users responsible for initiating the contract extraction.