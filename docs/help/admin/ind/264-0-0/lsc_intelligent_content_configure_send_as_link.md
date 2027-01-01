---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e133c39dee18be547d4ae009e826aaadd4bb2c3cfb05eacc51e2580179937993
title: Configure Email Templates and Presentation Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_configure_send_as_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_configure_send_as_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76e3bd865ee988958b6c6b831f1560a2bda6698b06a74d67a4575a8b676deb2f
description: Update the email templates that support sharing presentations with healthcare professionals (HCPs). Configure presentations and settings so that field users can share presentations as unique links in the email content. Together, these settings provide control over where presentation links appear and what presentations users can share.
products:
  - Life Sciences
release: "264"
---
# Configure Email Templates and Presentation Settings

Update the email templates that support sharing presentations with healthcare professionals (HCPs). Configure presentations and settings so that field users can share presentations as unique links in the email content. Together, these settings provide control over where presentation links appear and what presentations users can share.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d139874e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139874e66 ">To set up email templates and configure presentation settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139874e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you configure email templates and presentation settings, [create or update the Digital Experience site where HCPs can view presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_experience_cloud_site.htm&release=264.0.0&type=5 "Provide healthcare professionals (HCPs) with secure, token based access to a dedicated portal for reviewing presentations. When field users share presentations as email links, HCPs can view content in the presentation player without logging in or downloading attachments. In your Experience Cloud site, HCPs always see the latest version of the presentation content, and Life Sciences Cloud for Customer Engagement tracks presentation metrics and engagement data."). Take note of the presentation page URL.

To help ensure compliance, you must complete four steps before users can send presentations as links:

- Add placeholders for links in the email template content.
- Configure the email template record.
- Configure sharing settings for presentations.
- Configure the presentation record.

When configured, users can share links to approved presentations only in email templates that are authored and configured for that purpose.

1. In the email template ZIP file, update the index.html file. Include this placeholder where you want presentation links to appear in the email.
    
    ```
    <div class="LSC_PresentationLinks" ></div>
    ```
    
    Just before the email is sent, Salesforce generates the presentation links and inserts them where you add this placeholder.
2. Upload the email template ZIP file and configure email templates in Life Sciences Commercial.
    1. From the Admin Console, find and select **Email**, and then select **Email Templates**.
    2. Create an email template or upload a new version of an existing template.
    3. In the email template details, select **Send presentations as links**.
3. Configure sharing settings for presentations in Life Sciences Commercial.
    1. From the Admin Console, find and select **Intelligent Content**.
    2. Select Presentation Settings, and then scroll to Sharing Settings.
    3. Select **Send presentations as links**.
        
        You can also select **Send presentations as attachments** so that users can share presentations in both ways. Sending presentations as attachments is supported only in the Life Sciences Cloud mobile app.
    4. Enter how many days the links are valid for.
        
        By default, links expire after 7 days. The presentation’s activation and expiration dates, status, and any other visibility rules also control access to presentations.
    5. Enter the URL of the Digital Experience site where HCPs can view presentations.
    6. Save your changes.
4. In each presentation's settings, set which presentations sales reps can send by email.
    
    Field users can email only these presentations to HCPs. Email actions aren't available for other presentations.
    
    1. From the Admin Console, find and select **Intelligent Content**.
    2. On the Presentations page, create a presentation or open an existing one to edit its settings.
    3. In the presentation settings, select **Send presentation by email**.
    4. Repeat these steps for each presentation that you want sales reps to be able to share with HCPs as email links.
5. To support files larger than 18 MB, enable large file streaming by [adding trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&language=en_US) for:
    
    - The Digital Experience Site URL
    - The Salesforce domain URL

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_example.png)

Example This example email template includes a placeholder for field users to include links to presentations.

```
Innovative Solutions for Headache

Dear {{recipient.name}},

I hope this email finds you well. Please find below the presentations we discussed.

Understanding the Challenges of Headaches
Headaches are one of the most common neurological disorders affecting people of all ages.
They can range from mild, occasional discomfort to severe, chronic conditions that significantly impact daily life.
Headaches are broadly classified into primary headaches, tension-type headaches, cluster headaches, and secondary headaches.

Supporting Your Practice
Our team is committed to supporting you with comprehensive resources, including detailed clinical data and patient education materials.
<div class="LSC_PresentationLinks" min="1" max="2">Select a presentation:</div>

Thank you for your continued dedication to patient care. I look forward to the opportunity to collaborate with you.

Best regards,
{{sender.firstname}} {{sender.lastname}}
```

#### See Also

- [Create an Experience Cloud Site for Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_experience_cloud_site.htm&release=264.0.0&type=5 "Provide healthcare professionals (HCPs) with secure, token based access to a dedicated portal for reviewing presentations. When field users share presentations as email links, HCPs can view content in the presentation player without logging in or downloading attachments. In your Experience Cloud site, HCPs always see the latest version of the presentation content, and Life Sciences Cloud for Customer Engagement tracks presentation metrics and engagement data.")
- [Configure Presentation Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_settings.htm&release=264.0.0&type=5 "Presentation settings help to manage how your field users can find, share, and work with presentations in the content library and the presentation player. Manage data tracking, feedback capture, search settings, sharing settings, and so on. For granular control, apply settings for the entire org, for certain profiles, or for specific users.")
- [Create Presentations by Uploading Pages](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_upload_pages.htm&release=264.0.0&type=5 "Upload source files and create presentations. Each page in the presentation file is stored as a unique presentation page record.")
- [Guidelines for Life Sciences Email Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_reference.htm&release=264.0.0&type=5 "Create predefined email templates with dynamic variables, rich text, content fragments, and advanced queries so that field users can send personalized emails to healthcare professionals (HCPs). In the email template ZIP file, include structured layouts, images, text, fragments, and attachments. Then, admins can upload the ZIP files to Life Sciences Customer Engagement and create email templates.")