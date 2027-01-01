---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f296789118a860be75686071fc05160f2664a08329b81b8d2eedc5c726b7def7
title: Configure Virtual Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/video_call_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.video_call_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b301baf5522494823ab439c341ca94f42fb7b674eaa24cf6c58a251c2b3a3ba5
description: Now that you have connected the AWS account to Salesforce, you can configure the Virtual Calls utility. Input the appointment types that use the video feature, choose a transcription type, and provide the storage place for transcripts.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Virtual Calls

Now that you have connected the AWS account to Salesforce, you can configure the Virtual Calls utility. Input the appointment types that use the video feature, choose a transcription type, and provide the storage place for transcripts.

Before you can configure Virtual Calls, complete the steps to prepare your org for video visits, connect to Amazon Chime, and set up video appointment types.

1. From Setup, in the Quick Find box, enter Video, and select **Video Call Configuration**.
2. Click **New Video Call Configuration**.
3. Enter a Label name.
4. Enter an API name.
5. For Usage Type, choose **Chime**.
6. Optionally, enter the Experience Cloud API name for the page that includes the video component. If you haven't created this Experience Cloud page yet, you you can enter the API name after you do so.
7. Enter the Named Credential associated with your AWS Chime connection.
8. For AWS Visit Region, select the control region used when setting up your AWS Chime connection.
9. For AWS Endpoint region, choose the Media region used when setting up your AWS Chime connection.
10. For AWS Video Waiting Room and Messaging region, choose the Messaging region used when setting up your AWS connection.
11. For External Role Identifier, enter the AWS IAM Chime Role.
    
    Coordinate with your AWS admin to retrieve this value. It has a format that is looks like this: arn:aws:iam::00000000000:role/SampleChimeUser.
12. Leave the Storage Bucket name field blank, as it isn’t used.
13. Choose the Speech Analysis Service type.
    
    Transcribe Medical currently is only supported for US English.
14. For Video Call Appointment Type Value, enter one or more of the picklist values that you added to the Default Appointment Type picklist field to signify a video appointment in the Service Appointment object. Use semicolons to separate multiple values.
15. Save your changes.