---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2830248ba07eff3213706e2bfc0e0a8fb6f9965cb8f5ca47d2cd964523289d65
title: Review Guest User Object, Record, and Field Access for Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_guest_user_access_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_guest_user_access_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8c395a1ac66c58f0dd947a7cf2b0687636b8cf1f0a32a7b5df0abbb1675131a
description: When you allow public access to your Experience Cloud sites, make sure that unauthenticated guest users are able to access only the data that you want them to access. Use the Guest User Sharing Rule Access Report page in Setup to quickly see what objects, records, and fields are accessible to your guest users using guest user sharing rules. Experience Cloud sites are used in many ways. While the Guest User Sharing Rule Access Report page evaluates your configuration and flags potentially misconfigured sharing rules, only you know your site’s business needs. Carefully decide which records and fields are accessible to your guest users.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Review Guest User Object, Record, and Field Access for Sites

When you allow public access to your Experience Cloud sites, make sure that unauthenticated guest users are able to access only the data that you want them to access. Use the Guest User Sharing Rule Access Report page in Setup to quickly see what objects, records, and fields are accessible to your guest users using guest user sharing rules. Experience Cloud sites are used in many ways. While the Guest User Sharing Rule Access Report page evaluates your configuration and flags potentially misconfigured sharing rules, only you know your site’s business needs. Carefully decide which records and fields are accessible to your guest users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US" target="_blank">LWR and Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31339e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31339e81 ">To access Guest User Sharing Rule Access Report:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31339e81 ">
              <p>Manage Users </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31339e81 ">To access Experience Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31339e81 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Is a member of the Experience Cloud
                site</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31339e81 ">To edit object and field permissions in profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31339e81 ">
              <p>Manage Profiles and Permission Sets </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Review all rows in the report, and then validate the intent of sharing the object with the guest user. We strongly recommend that you test any access changes in a sandbox environment before implementing them in production.

Keep these considerations in mind when using the Guest User Sharing Rule Access Report.

- If an object returns more than 10,000 results, the results are an approximation and can skew lower. Converted leads may also be counted incorrectly as leads, rather than an account, an opportunity, and contacts.
- The number of fields identified as having personal information are based on individual fields, not aggregate fields. For example, a name field is counted twice, for both first and last name.
- For each object, a warning icon next to a field name identifies the field as one that potentially exposes personal data. Decide whether to hide this field from guest users.
- The report is missing the following object counts: Solution, EmailMessage, Contact, CaseComment, Task, Note, Pricebook2, Partner, CollaborationGroup, AccountContactRelation. Use the Guest User Sharing rules you’ve created for these objects to check whether any of their records are viewable by guest users.
- The Guest User Sharing Rule Access Report is available for LWR and Aura sites.
- The Network object always shows in the report, as it houses the site.
- Please be patient. Depending on the number of objects being reviewed, the page can take a few minutes to load.

1. From Setup, in the Quick Find box, enter Guest User Sharing Rule Access Report, and then select **Guest User Sharing Rule Access Report**.
2. Select a site from the dropdown, and review the report to see if any of your data is at risk of being accessible through the guest user record. Repeat this step for each site in your org.
3. If you want to change object-level access, you can do so in the guest user record, profile, permission set, or permission set group. You can access the guest user profile through **Digital Experiences** | **\[Your Site’s Name\] Builder** | **Settings** | **General** | **\[Your Site’s Name\] Profile**.
4. If access to records is granted through guest user sharing rules, review the rules’ criteria, and make any changes you need to.
5. After changing access levels, refresh the page and check to ensure the tool reflects the access levels you have set.
6. Test your access changes in a sandbox before changing them in production.