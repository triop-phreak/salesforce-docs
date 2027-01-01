---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cda4f0026cf0199d936c30416a2b41587834370c26c8d654ed87ecc7884fd1c
title: Manage Email Template Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_templates_manage_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_templates_manage_versions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5306aea7cc4baf6b9e04d3d65ac2c7d13ca5049631130f113c317236ab0fa9e9
description: Rather than creating a new email template, you can upload new versions to make smaller changes such as updating email text or images.
products:
  - Life Sciences
release: "264"
---
# Manage Email Template Versions

Rather than creating a new email template, you can upload new versions to make smaller changes such as updating email text or images.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d144962e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144962e66 ">To manage email template versions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d144962e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select **Email**, and then select **Email Templates**.
3. Open a template, and then scroll to Email Template Version History.
4. To see details about a previous version of the template, click the version number.
5. To upload a new version of the template, click **New Version**.
6. In the New Email Template window, upload the new ZIP file and update the template’s details.
    
    Fragments and email attachments in the ZIP file are also updated. If the new ZIP file version doesn’t contain fragments, the previous fragments are deleted.
7. Save your changes.
    
    If the template is already active, the new version is available for use.
8. To share new or updated fragments from the new template version so the right sales reps see them when they send emails, click **Update Fragments**.

#### See Also

- [Manage, Share, and Track Email Fragments](https://help.salesforce.com/s/articleView?id=ind.lsc_email_manage_fragments.htm&release=264.0.0&type=5 "Fragments are reusable HTML content blocks that sales reps can insert into the body of an email template to customize email content. For example, a fragment can contain a preapproved product blurb, such as key benefits or usage instructions. Users with access to that fragment can insert it into emails, and you can track which fragments are included in each sent email.")