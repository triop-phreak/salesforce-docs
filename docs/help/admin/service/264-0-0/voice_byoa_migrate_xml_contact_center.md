---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79007770ac32272049fb2184162931af516b4df9c160cb42a3f179f5599a12ed
title: Migrate an Existing Salesforce Contact Center Created from an XML Import
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_byoa_migrate_xml_contact_center.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_byoa_migrate_xml_contact_center.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf80ebcb4591f4a8b10370aae14c2d5ffee681805d5f4d4901032b8f78a72cc9
description: If you created your contact center using the XML-import process, migrate your contact center to take advantage of easier maintenance and additional features. Perform the migration to easily update your contact center to future versions–you won’t need to manually update the serverless application anymore. The migration also gives you access to more Salesforce Voice features.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Migrate an Existing Salesforce Contact Center Created from an XML Import

If you created your contact center using the XML-import process, migrate your contact center to take advantage of easier maintenance and additional features. Perform the migration to easily update your contact center to future versions–you won’t need to manually update the serverless application anymore. The migration also gives you access to more Salesforce Voice features.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_important.png)

Important Serverless application is scheduled for retirement, and no new updates will be available after Winter '26 release. Transition to open-source CloudFormation templates for ‌greater transparency and control over your AWS artifacts.

For a list of features that are unavailable or limited with contact centers created from an XML import, see “XML Imports” in [Salesforce Voice Limits and Limitations](https://help.salesforce.com/s/articleView?id=service.voice_limitations.htm&type=5&language=en_US).

The migration involves creating a Salesforce Voice contact center within your existing Amazon Connect instance. This migration allows Salesforce to assume the AWS IAM role on your behalf and integrate Voice with Amazon Connect. Voice reuses your Amazon Connect instance’s S3 bucket, contact record data stream, Kinesis video stream, and Contact Lens stream.

Creating the contact center also creates Amazon Connect components that are preconfigured to work with your new contact center. For example, you get new versions of the Lambda functions.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_tip.png)

Tip Because the migration brings down your contact center, we strongly recommend that you perform this task during off-peak hours.

For more information about creating a contact center by importing the contact center definition XML file, see [this PDF](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/support_voice_pt_amazon_connect.pdf).

- **[Complete Migration Prerequisite Tasks](https://help.salesforce.com/s/articleView?id=service.voice_byoa_migrate_xml_contact_center.htm&release=264.0.0&type=5)**  
    Before you create your contact center, complete these tasks in your existing Amazon Connect instance.
- **[Migrate Your Existing Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_byoa_migrate_xml_contact_center.htm&release=264.0.0&type=5)**  
    Migrate your contact center within the existing Amazon Connect instance.
- **[Test Your New Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_byoa_migrate_xml_contact_center.htm&release=264.0.0&type=5)**  
    Test your new contact center to ensure that it works.
- **[Clean Up Your Amazon Connect Environment](https://help.salesforce.com/s/articleView?id=service.voice_byoa_migrate_xml_contact_center.htm&release=264.0.0&type=5)**  
    To avoid conflicts with stale code from the serverless application or the previous versions of Lambda functions, delete the AWS serverless application and Lambda functions from the AWS.
- **[Grant Access to Old Call Recordings](https://help.salesforce.com/s/articleView?id=service.voice_byoa_migrate_xml_contact_center.htm&release=264.0.0&type=5)**  
    Perform these tasks to access call recordings in your new contact center. Because the Universal Call Recordings option isn’t supported by contact centers created using the XML-import option, you must perform these manual steps to grant users in the new contact center access to the old recordings.

## Complete Migration Prerequisite Tasks

Before you create your contact center, complete these tasks in your existing Amazon Connect instance.

1. If your call recordings S3 bucket has a bucket policy, save a copy of the policy and then remove it. You can append that policy to the new policy after the stack is created. If you don’t remove the policy, the new stack can’t be created.
    1. Log in to your Amazon Connect instance.
    2. In the left panel of Amazon Connect, click **Data Storage**, then get the bucket name under the Call Recordings section. When you create your contact center, the new call recordings are saved to this same bucket.
    3. In Amazon Connect, search S3, hover over the S3 option, and click **Buckets**.
        
        ![The Buckets option appears inside the S3 service.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_amazons3_buckets_search.png)
    4. Find and open your call recordings S3 bucket.
    5. Click **Permissions**, copy the bucket policy, then delete it. If you have a bucket policy, the stack creation fails. To access recordings in your new contact center, you’ll append your old policy to the generated one after you create the stack.
2. Deactivate the Kinesis contact record stream event triggers in the existing CTRDataSyncFunction and ContactLensConsumerFunction Lambda functions. When the new contact center is created, these events automatically trigger the newly provisioned versions of these functions. You don’t want the same stream to trigger both Lambda functions
    1. In Amazon Connect, search Lambdas and click **Lambda**.
    2. Search Ctrdata, then select CTRDataSyncFunction Lambda from your existing contact center. The function names are prepended with your contact center name.
        
        ![The list of functions is filtered based on what you enter in the search box.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_amazon_lambda_search.png)
    3. Select the Configuration Tab and then the Triggers subtab.
        
        ![The Triggers tab shows that the Kinesis trigger is enabled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_amazon_lambda_triggers.png)
    4. Select the checkbox next to the Kinesis trigger and click **Edit**.
    5. To deactivate the trigger, uncheck **Activate trigger** and click **Save**.
    6. To deactivate the ContactLensConsumerFunction Lambda function, repeat these steps.
3. In the Contact Center details page in Salesforce, delete all agents, supervisors, and admins from your existing contact center. You’ll add these users to the new contact center after it’s created. Each user can be assigned to only one contact center.
4. Create an IAM role. When you add the provisioning policy for this role, get the policy from [GitHub](https://github.com/service-cloud-voice/examples-from-doc/blob/main/iam_policies/SCVProvisioningPolicy.json) and replace all parameters. For example, replace the <BYOAC\_CUSTOM\_S3\_BUCKET> parameter with the name of the call recordings S3 bucket. For information about creating the IAM role and applying the provisioning policy, see [Configure AWS Identity and Access Management (IAM) Role for Voice](https://help.salesforce.com/s/articleView?id=service.voice_ac_iam_role.htm&type=5&language=en_US).

## Migrate Your Existing Contact Center

Migrate your contact center within the existing Amazon Connect instance.

1. Create a contact center in Salesforce using the instructions in this [help article](https://help.salesforce.com/s/articleView?id=service.voice_existing_byoa_auto.htm&type=5&language=en_US). Use your existing Amazon Connect instance by entering your instance details. Ignore the tasks mentioned after step 9.
2. In Amazon Connect, modify your existing Amazon Connect flows to use the latest Lambda functions. To swap out the old functions, update the references to them in the Invoke AWS Lambda function blocks in the flows. The latest functions have names appended with the new contact center’s internal name. After you’re done updating the flows, save and publish them.
    
    ![The Invoke AWS Lambda function in the flow is currently set to run the old version of the Lambda function.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_amazon_flows_select_lambda.png)
3. Delete all users from your Amazon Connect instance. For instructions, see [Delete users from your Amazon Connect instance](https://docs.aws.amazon.com/connect/latest/adminguide/delete-users.html).
4. In the Contact Center details page in Salesforce, add users to your new contact center and create their quick connects. Adding users to the contact center also automatically adds the users to Amazon Connect.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_tip.png)
    
    Tip To ensure you’re doing this correctly, add a few users first and then run tests to verify that they can make and receive calls. Test any other features as well. Then add the remaining users. For instructions, see [Add and Remove Users To Your Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_setup_cc_add_users.htm&type=5&language=en_US).
5. In the Contact Center details page, configure the new contact center. Modify the new contact center using the same changes applied to the old contact center. For example, reapply queue and presence status mappings, and add contact center channels and groups.

## Test Your New Contact Center

Test your new contact center to ensure that it works.

1. Verify that the Amazon Connect flows work as expected by making inbound, outbound, transfer, and callback calls.
2. Verify that the queue mappings, contact center channels, presence status mapping, and contact center groups in the new contact center work as expected.

## Clean Up Your Amazon Connect Environment

To avoid conflicts with stale code from the serverless application or the previous versions of Lambda functions, delete the AWS serverless application and Lambda functions from the AWS.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_important.png)

Important Serverless application is scheduled for retirement, and no new updates will be available after Winter '26 release. Transition to open-source CloudFormation templates for ‌greater transparency and control over your AWS artifacts.

1. In Amazon Connect, search Serverless, then click **Serverless Application Repository**.
2. Select your serverless application and click **Delete**.
3. Change the contact center label to something like “DO NOT DELETE <contact center name>.” You can’t delete the old contact center because existing voice calls are associated with it

## Grant Access to Old Call Recordings

Perform these tasks to access call recordings in your new contact center. Because the Universal Call Recordings option isn’t supported by contact centers created using the XML-import option, you must perform these manual steps to grant users in the new contact center access to the old recordings.

1. To access old voice call recordings from the old contact center in the new one, enable Universal Call Recording in the old contact center. To enable it, set these parameters in the reqhvcc section of the old contact center definition XML file.
    
     
    | Parameter | Value |
    | --- | --- |
    | Universal\_Call\_Recording | Set to true. |
    | Region | Set to the region of your new contact center. |
    | TrustedRoleArn | Set to the IAM role that you created. |
    
    Here’s a sample of the items to add.
    
    ```
    <sections>
    
    <items>
    <label>Universal Call Recording Access</label>
    <name>reqUniversalCallRecordingAccess</name>
    <value>true</value>
    
    </items><items>
    <label>Region</label>
    <name>reqRegion</name>
    <value>us-west-2</value>
    
    </items><items>
    <label>Trusted Role ARN</label>
    <name>reqTrustedRoleARN</name>
    <value>arn:aws:iam::547100965505:role/ProvisioningRole</value>
    
    </items>
    <name>reqHvcc</name>
    
    </sections>
    ```
    
    For more information, see “Enable Universal Call Recording in an Existing Contact Center” in [this PDF](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/support_voice_pt_amazon_connect.pdf).
2. Append your old bucket policy to the newly generated one for the call recordings S3 bucket. You copied the old policy when you completed the [prerequisite steps](https://help.salesforce.com/s/articleView?id=service.voice_byoa_migrate_xml_contact_center.htm&release=264.0.0&type=5 "If you created your contact center using the XML-import process, migrate your contact center to take advantage of easier maintenance and additional features. Perform the migration to easily update your contact center to future versions–you won’t need to manually update the serverless application anymore. The migration also gives you access to more Salesforce Voice features.").
3. In Amazon Connect, similar to how you created the IAM Role in the [prerequisite steps](https://help.salesforce.com/s/articleView?id=service.voice_byoa_migrate_xml_contact_center.htm&release=264.0.0&type=5 "If you created your contact center using the XML-import process, migrate your contact center to take advantage of easier maintenance and additional features. Perform the migration to easily update your contact center to future versions–you won’t need to manually update the serverless application anymore. The migration also gives you access to more Salesforce Voice features."), create a SCVS3Role role with the “<contact\_center\_internal\_name>-SCVS3Role” naming convention.
4. After you create the SCVS3Role role, attach this inline policy. In the policy, replace <BYOAC\_CUSTOM\_S3\_BUCKET> with your call recordings S3 bucket name.
    
    ```
    {    
        "Version": "2012-10-17",    
        "Statement": [        
            {            
                "Action": [        
                    "s3:GetObject",                
                    "kms:Decrypt",                
                    "s3:ListBucket"            
                ],            
                "Resource": [                 
                    arn:aws:s3:::<BYOAC_CUSTOM_S3_BUCKET>            
                ],            
                "Effect": "Allow",            
                "Sid": "byoacSCVS3Sid"        
            }    
        ]
    }
    ```