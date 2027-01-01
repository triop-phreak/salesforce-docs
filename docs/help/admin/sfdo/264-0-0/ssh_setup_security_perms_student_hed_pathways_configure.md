---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d5c3e8f785e8a729c5b76cd473af8cb403e160f253f216ee6fc23c65d81fbb0
title: Configure Student Permissions for Pathways
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_security_perms_student_hed_pathways_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_student_hed_pathways_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c8b75d369f2471781c07e2a9c41b5842485ea2849360acfac4cf901b400d7c1
description: Give students the object and field permissions they need to use Pathways in the portal.
products:
  - Nonprofit
  - Education
release: "264"
---
# Configure Student Permissions for Pathways

Give students the object and field permissions they need to use Pathways in the portal.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Requires a Customer Community Plus or Customer Community Plus Login license, such as through Experience Cloud for Learner Success.

- **[Learn About Student Permissions for Pathways](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_student_hed_pathways_configure.htm&release=264.0.0&type=5)**  
    Make sure your students have the access they need to the objects and fields used specifically by Pathways.
- **[Course Bookmark Permissions for Students](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_student_hed_pathways_configure.htm&release=264.0.0&type=5)**  
    Configure the required permissions for the Course Bookmark object for students.
- **[Personal Program Plan Permissions for Students](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_student_hed_pathways_configure.htm&release=264.0.0&type=5)**  
    Configure the required permissions for the Personal Program Plan object for students.
- **[Personal Program Plan Course Permissions for Students](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_student_hed_pathways_configure.htm&release=264.0.0&type=5)**  
    Configure the required permissions for the Personal Program Plan Course object for students.
- **[Personal Program Plan Term Permissions for Students](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_student_hed_pathways_configure.htm&release=264.0.0&type=5)**  
    Configure the required permissions for the Personal Program Plan Term object for students.
- **[Plan Requirement Permissions for Students](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_student_hed_pathways_configure.htm&release=264.0.0&type=5)**  
    Configure the required permissions for the Plan Requirement object for students.
- **[Program Plan Permissions for Students](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_student_hed_pathways_configure.htm&release=264.0.0&type=5)**  
    Configure the required permissions for the Program Plan object for students.

## Learn About Student Permissions for Pathways

Make sure your students have the access they need to the objects and fields used specifically by Pathways.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_tip.png)

Tip Setting all permissions correctly is essential, but pay especially close attention to setting field permissions. If field permissions are incorrect, students are likely to encounter errors in the portal. It's easy to overlook a field, and tracking down the source of errors can be tricky and time-consuming. So double-check your field permissions—or better yet, triple-check them.

Students using Pathways in the portal also need access to some fields on the Account, Contact, and Course objects. For details, see [Configure Student Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_student_hed_configure.htm&release=264.0.0&type=5 "Give students the object and field permissions they need to use Student Success Hub from the portal.").

## Course Bookmark Permissions for Students

Configure the required permissions for the Course Bookmark object for students.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.568627450980397%">
              <col style="width:78.43137254901961%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e176">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e182">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e176 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e182 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e176 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e182 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e176 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e182 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e176 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e182 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
            </tbody>
          </table>

### Field Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.153846153846153%">
              <col style="width:21.153846153846153%">
              <col style="width:57.692307692307686%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e275">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e281">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e287">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e275 ">
                  <p style="margin-bottom:0;">Bookmark Type</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e281 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e287 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e275 ">
                  <p style="margin-bottom:0;">Bookmarked For</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e281 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e287 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e275 ">
                  <p style="margin-bottom:0;">Course</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e281 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e287 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
            </tbody>
          </table>

## Personal Program Plan Permissions for Students

Configure the required permissions for the Personal Program Plan object for students.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.568627450980397%">
              <col style="width:78.43137254901961%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e404">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e410">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e404 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e410 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e404 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e410 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e404 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e410 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e404 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e410 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
            </tbody>
          </table>

### Field Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.153846153846153%">
              <col style="width:21.153846153846153%">
              <col style="width:57.692307692307686%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e503">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e509">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e515">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e503 ">
                  <p style="margin-bottom:0;">Assigned To</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e509 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e515 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
            </tbody>
          </table>

## Personal Program Plan Course Permissions for Students

Configure the required permissions for the Personal Program Plan Course object for students.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.568627450980397%">
              <col style="width:78.43137254901961%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e589">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e595">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e589 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e595 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e589 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e595 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e589 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e595 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e589 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e595 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
            </tbody>
          </table>

### Field Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.153846153846153%">
              <col style="width:21.153846153846153%">
              <col style="width:57.692307692307686%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e688">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e694">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e700">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e688 ">
                  <p style="margin-bottom:0;">Course</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e694 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e700 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e688 ">
                  <p style="margin-bottom:0;">Credit Hours</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e694 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e700 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e688 ">
                  <p style="margin-bottom:0;">Placeholder Name</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e694 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e700 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e688 ">
                  <p style="margin-bottom:0;">Sort Order</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e694 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e700 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
            </tbody>
          </table>

## Personal Program Plan Term Permissions for Students

Configure the required permissions for the Personal Program Plan Term object for students.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.568627450980397%">
              <col style="width:78.43137254901961%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e838">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e844">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e838 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e844 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e838 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e844 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e838 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e844 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e838 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e844 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
            </tbody>
          </table>

### Field Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.153846153846153%">
              <col style="width:21.153846153846153%">
              <col style="width:57.692307692307686%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e937">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e943">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e949">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e937 ">
                  <p style="margin-bottom:0;">Sequence</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e943 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e949 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e937 ">
                  <p style="margin-bottom:0;">Term</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e943 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e949 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
            </tbody>
          </table>

## Plan Requirement Permissions for Students

Configure the required permissions for the Plan Requirement object for students.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.568627450980397%">
              <col style="width:78.43137254901961%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e1044">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e1050">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1044 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1050 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1044 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1050 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1044 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1050 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1044 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1050 ">

                </td>

              </tr>
            </tbody>
          </table>

### Field Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.153846153846153%">
              <col style="width:21.153846153846153%">
              <col style="width:57.692307692307686%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e1134">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e1140">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e1146">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1134 ">
                  <p style="margin-bottom:0;">Category</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1140 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1146 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1134 ">
                  <p style="margin-bottom:0;">Course</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1140 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1146 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1134 ">
                  <p style="margin-bottom:0;">Credits</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1140 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1146 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1134 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1140 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1146 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1134 ">
                  <p style="margin-bottom:0;">Plan Requirement</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1140 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1146 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1134 ">
                  <p style="margin-bottom:0;">Program Plan</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1140 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1146 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1134 ">
                  <p style="margin-bottom:0;">Sequence</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1140 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1146 ">

                </td>

              </tr>
            </tbody>
          </table>

## Program Plan Permissions for Students

Configure the required permissions for the Program Plan object for students.

### Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.568627450980397%">
              <col style="width:78.43137254901961%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e1327">
                  <p style="margin-bottom:0;">Permission Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e1333">
                  <p style="margin-bottom:0;">Enabled</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1327 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1333 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1327 ">
                  <p style="margin-bottom:0;">Create</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1333 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1327 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1333 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1327 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1333 ">

                </td>

              </tr>
            </tbody>
          </table>

### Field Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.153846153846153%">
              <col style="width:21.153846153846153%">
              <col style="width:57.692307692307686%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e1417">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e1423">
                  <p style="margin-bottom:0;">Read Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37006e1429">
                  <p style="margin-bottom:0;">Edit Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1417 ">
                  <p style="margin-bottom:0;">Account</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1423 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1429 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1417 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1423 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1429 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1417 ">
                  <p style="margin-bottom:0;">Total Required Credits</p>
                </td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1423 ">
                  <p style="margin-bottom:0;">√</p>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d37006e1429 ">

                </td>

              </tr>
            </tbody>
          </table>