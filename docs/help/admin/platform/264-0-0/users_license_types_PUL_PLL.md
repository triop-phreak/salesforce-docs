---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c2422535a91f67d357cfeb3d30d5f4ca9cc0651cd98f214520d604b734923e4
title: Salesforce Platform License and Salesforce Platform Login License
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_license_types_PUL_PLL.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_license_types_PUL_PLL.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbfda81dbaa472e5530b360140ace639fe3abf8a7092c98512887dcf2f755cc9
description: The Lightning Platform and Lightning Platform Plus licenses contain the Salesforce Platform license. The Salesforce Platform license is designed for users who need access to custom apps but not to standard CRM functionality. This license is offered on a fixed per user/per month basis. The Salesforce Platform Login license with the Salesforce Platform permission set license gives users the same functionality and access as the Salesforce Platform license. But with this combination, you have the flexibility to pay per login, instead of paying a fixed amount per user, per month.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Salesforce Platform License and Salesforce Platform Login License

The Lightning Platform and Lightning Platform Plus licenses contain the Salesforce Platform license. The Salesforce Platform license is designed for users who need access to custom apps but not to standard CRM functionality. This license is offered on a fixed per user/per month basis. The Salesforce Platform Login license with the Salesforce Platform permission set license gives users the same functionality and access as the Salesforce Platform license. But with this combination, you have the flexibility to pay per login, instead of paying a fixed amount per user, per month.

## Platform License Details

Users with the Salesforce Platform license can access:

- Custom apps developed in your organization or installed from AppExchange.
- Core platform functionality, such as accounts, contacts, reports, dashboards, documents, and custom tabs.
- Connect Offline.
- Lightning Console app, if enabled.

Users who are given access to Cases can create and update cases, but only users with the Service Cloud license can work on and resolve cases. If the user has the appropriate permissions, they can also view Lightning Knowledge articles. See [Knowledge User](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_users_lex.htm&language=en_US).

## Object-Level Access Provided with the Salesforce Platform License

For users with the Salesforce Platform license, their access to standard objects varies based on their assigned permission set licenses (PSLs). This table shows the object-level access granted by the Salesforce Platform license. To illustrate how PSLs affect object-level access, the third column shows the extra access users receive when the Company Community for Force.com PSL is included with the Platform license.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" id="d29740e74">Object</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" id="d29740e77">Salesforce Platform License object permissions</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" id="d29740e80">Company Community for PSL object permissions</th>
          </tr>
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="text-align:left;vertical-align:top;" id="d29740e86">Table Key: Read (R), (C), Edit (E), Delete (D), View All
              Records (VR), Modify All Records (MR), View All Fields (VF)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Accounts</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">R, C, E, D, VR, MR, VF</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D, VR, MR</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Assets</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">R, C, E, D, VF</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Background Operations</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">R, VF</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Cases</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Contacts</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">R, C, E, D, VR, MR, VF</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D, VR, MR</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Documents</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">R, C, E, D, VR, MR, VF</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D, VR, MR</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Endorsements</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">R, C, E, D, VR, MR, VF</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D, VR, MR</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Ideas</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">R, C, VF</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Individuals</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">R, C, E, D, VR, MR, VF</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Push </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">R, C, E, D, VF</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Skills</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">R, C, E, D, VR, MR, VF</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D, VR, MR</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Skill Users</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">R, C, E, D, VR, MR, VF</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D, VR, MR</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Social Posts</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Work Orders</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Certification Definitions</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Certification Section Definitions</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Certification Definitions</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Certification Steps</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D, VR, MR</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Certifications</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D, VR, MR</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Coaching</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Environment Hub Members</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Feedback Question Sets</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Feedback Questions</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Feedback Requests</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Feedback</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Goal Collaborators</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Goal Links</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Goals</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Idea Themes</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 "> Data Links</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Metrics</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Performance Cycles</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Questions</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Reward Fund Types</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Reward Funds</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
          <tr class="">
            <td data-label="Table Key: Read (R), (C), Edit (E), Delete (D), View All Records (VR), Modify All Records (MR), View All Fields (VF)" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e74 d29740e86 ">Rewards</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e77 d29740e86 ">-</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e80 d29740e86 ">R, C, E, D</td>

          </tr>
        </tbody>
      </table>

## Salesforce Platform Login License Details

With login-based licenses, you purchase a specific number of unique logins to be used during a contract period. When users log in for the first time during a 24-hour period, they consume one unique login. If they log in multiple times within the same 24-hour period, they don’t consume extra unique logins. So, only one unique login is consumed per user, per day.

The ratio between the number of logins you purchase and the number of user login licenses that are provisioned in your org is 1:20. This large ratio ensures that you have enough licenses to assign to all the login-based users that you could create. For example, if you purchase 1 login, then 20 user login licenses are provisioned in your org. If you purchase 1,000 logins, then 20,000 user login licenses are provisioned in your org.

When you purchase the Salesforce Platform Login license you also get 10,000 credits. Each unique login consumes 50 credits, so 10,000 credits can buy you 200 unique logins. Because the ratio between unique logins and user login licenses is 1:20, 4,000 user login licenses are provisioned to your org when you purchase 1 Salesforce Platform Login license.

Use [Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US) to track daily unique login consumption of Platform logins and dev credits. Or monitor login activity from [Login History](https://help.salesforce.com/s/articleView?id=xcloud.users_login_history.htm&language=en_US).

Salesforce also sends a monthly account summary email to the primary billing contact and any other contact who is entitled to receive this information according to your contract.

## Side-By-Side Comparison of the Salesforce Platform and Salesforce Platform Login Licenses

The Salesforce Platform license is designed for users who need access to custom apps but not to standard CRM functionality. When you assign users the Salesforce Platform Login license AND the Salesforce Platform permission set license (PSL), they receive the same functionality and access as users with the Salesforce Platform license. But with the Salesforce Platform Login license and Platform PSL, you have the flexibility to pay per login, instead of paying a fixed amount per user, per month.

The Platform license is billed on a per-seat basis and adds per-user data storage and API call entitlements to a customer’s tenant. On the other hand, the Platform Login license is billed on a per-login basis and doesn’t add per-user data storage or API call entitlements to a customer’s tenant. Users with the Platform Login license simply draw from whatever data storage or API call entitlements that the customer tenant has.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Where the Licenses Differ">
        <caption>Where the Licenses Differ</caption>
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d29740e584">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d29740e587">Salesforce Platform</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d29740e590">Salesforce Platform Login</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e584 ">Billing model</td>

            <td data-label="Salesforce Platform" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e587 ">Per seat (named user)</td>

            <td data-label="Salesforce Platform Login" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d29740e590 ">Per login (consumption-based)</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d29740e584 ">Custom objects</td>

            <td data-label="Salesforce Platform" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d29740e587 ">
              <p>- 10 (Standalone or Starter Edition)</p>
              <p style="margin-bottom:0;">- 110 (Plus Edition) per license</p>
            </td>

            <td data-label="Salesforce Platform Login" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d29740e590 ">10 per license</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d29740e584 ">Data storage</td>

            <td data-label="Salesforce Platform" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d29740e587 ">
              <p>- 20 MB/user (EE);</p>
              <p>- 120 MB/user (UE for Plus)</p>
              <p style="margin-bottom:0;">- 2-GB file storage/user</p>
            </td>

            <td data-label="Salesforce Platform Login" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d29740e590 ">No per-user allocation — org-level entitlements only</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d29740e584 ">API calls/day</td>

            <td data-label="Salesforce Platform" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d29740e587 ">
              <p>- 200/member (EE/UE Starter) - 1,000/member (EE Plus)</p>
              <p style="margin-bottom:0;">- 5,000/member (UE Plus)</p>
            </td>

            <td data-label="Salesforce Platform Login" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d29740e590 ">
              <p style="margin-bottom:0;">No per-user allocation — org-level entitlements only</p>
            </td>

          </tr>
        </tbody>
      </table>

Where the Licenses Are the Same   
| Feature | Salesforce Platform | Salesforce Platform Login |
| --- | --- | --- |
| AI capabilities | Via Salesforce Platform permission set | Via Salesforce Platform permission set |
| Lightning Console app | Can be enabled | Can be enabled |
| User type required | Internal employees/contractors only | Internal employees/contractors only |