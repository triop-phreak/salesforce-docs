---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71a7feb4e0cc5d59aa852f77a7f7415434387d615b6f2c0bf4d74d09f7a69d4d
title: Configure Video Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_virtual_care_configure_video_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_configure_video_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8aba2046081a14fbeea1d80c3152bb19740d2bbc65571887008dc1e88c65fd1d
description: Now that you have connected the AWS account to Salesforce, you can configure the Video Visit utility. Input the appointment types that use the video feature, choose a transcription type, and provide the storage place for transcripts.
products:
  - Health
release: "264"
---
# Configure Video Visits

Now that you have connected the AWS account to Salesforce, you can configure the Video Visit utility. Input the appointment types that use the video feature, choose a transcription type, and provide the storage place for transcripts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24467e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24467e66 ">To administer Video Calls:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24467e66 ">Health Cloud Video Calls permission set</td>

          </tr>
        </tbody>
      </table>

Before you can configure video calls, complete the steps to prepare your org for video visits, connect to Amazon Chime, and set up video appointment types.

1. From Setup, in the Quick Find box, enter Video, and select **Video Call Configuration**.
2. Click **New Video Call Configuration**.
3. Enter a Label name.
4. Enter an API name.
5. For Usage Type, choose **Chime**.
6. Optionally, enter the Experience Cloud API name for the page that includes the video component. If you haven't created this Experience Cloud page yet, you can enter the API name after you do so.
7. Enter the Named Credential associated with your AWS Chime connection.
8. For AWS Visit Region, select the control region used when setting up your AWS Chime connection.
9. For AWS Endpoint Region, choose the Media region used when setting up your AWS Chime connection.
10. For AWS Video Waiting Room and Messaging Region, choose the Messaging Region used when setting up your AWS connection.
11. For External Role Identifier, enter the AWS IAM Chime Role.
    
    Coordinate with your AWS admin to retrieve this value. It has a format that looks like this: arn:aws:iam::00000000000:role/SampleChimeUser.
12. Leave the Storage Bucket name field blank, as it isn’t used.
13. Choose the Speech Analysis Service type.
    
    Transcribe Medical currently is only supported for US English.
14. For Video Call Appointment Type Value, enter one or more of the picklist values that you added to the Default Appointment Type picklist field to signify a video appointment in the Service Appointment object. Use semicolons to separate multiple values.
15. Save your changes.

#### See Also

- [_Salesforce Help_: AWS Region Setting Guidelines](https://docs.aws.amazon.com/chime-sdk/latest/dg/sdk-available-regions.html)