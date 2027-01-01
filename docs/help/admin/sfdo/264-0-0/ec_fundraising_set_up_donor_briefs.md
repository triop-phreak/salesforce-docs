---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a699163bf1a64fabe95b8a75fdc5b85998e88a6d07a1b866b2e0e15df6ce9e8
title: Configure Donor Brief Generation in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_set_up_donor_briefs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_set_up_donor_briefs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90fda5145afd531183c7d8955ae66d2a6c1039c20c2df15f59cf72e3b1b9ce53
description: Enable document generation settings and create a public group to provide template access for donor brief generation.
products:
  - Education Cloud
release: "264"
---
# Configure Donor Brief Generation in Education

Enable document generation settings and create a public group to provide template access for donor brief generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d167786e37">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d167786e37 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d167786e37 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                and <strong>Developer</strong> Editions with Education Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d167786e85">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d167786e88">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167786e85 ">To configure donor brief generation:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d167786e88 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, click **Feature Settings**.
2. Click **Document Generation**, and then click **General Settings**.
3. Turn on **Design Document Templates in Salesforce**.
4. Go to **Document Generation Settings**.
5. Click **New**.
6. In the Label field, enter DocumentGenerationSetting.
7. In the Document Template Library Name field, enter DocGenDocumentTemplateLibrary.
8. In Preview Type, select **PDF**.
9. Turn on **Enable Server-Side Documentation Generation**.
10. Click **Create**.
    
    Next, provide template access for donor brief generation.
11. From Setup, in the Quick Find box, enter Users, and select **Public Groups**.
12. To create a new public group, click **New**.
13. In Label, enter a name. For instance, Donor Brief 2024.
    
    The Group Name field is automatically populated based on the label name.
14. In Search, select **Users**.
15. From the Available Members list, select the users who create donor briefs and add them to the Selected Members list.
16. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note In the future, if more users must create donor briefs, give them the DocGen licenses and add them to this public group. If DocGen access is removed from a user, remove the user from this public group. Users who aren't part of this public group, can't see the option to create donor briefs.