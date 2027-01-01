---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20553f4ff13b43b3cfbfb4d18ea75d0f07cc072134f8a0a218f38e30cddccb28
title: Add Object Permissions to Custom Permission Sets for Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_add_object_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_add_object_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d88209ca26171f51f03b2add223126915106e9444896a1b8542a9d49daf8da2
description: Object permissions for new Data Cloud objects are added to all standard Data Cloud permission sets when the new objects is added. However, object permissions for new objects but must be manually added to custom permission sets. Use these object permissions to update any custom Data Cloud permission sets that were created before the new object was added to Data Cloud.
products:
  - Data 360
release: "264"
---
# Add Object Permissions to Custom Permission Sets for Data 360

Object permissions for new Data Cloud objects are added to all standard Data Cloud permission sets when the new objects is added. However, object permissions for new objects but must be manually added to custom permission sets. Use these object permissions to update any custom Data Cloud permission sets that were created before the new object was added to Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d226693e38">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d226693e38 ">To create permission sets:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226693e38 ">Manage Profiles and Permission Sets</td>

        </tr>
      </tbody>
    </table>

## Data Cloud Standard Permission Sets with Enhanced Security Data Spaces

If you've enabled enhanced Data Space Security, review these objects and permissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20.079522862823065%">
          <col style="width:19.880715705765407%">
          <col style="width:20.079522862823065%">
          <col style="width:19.880715705765407%">
          <col style="width:20.079522862823065%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" id="d226693e84">Data Cloud Object Name</th>
            <th scope="col" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" id="d226693e87">Date Object was Added to Data Cloud</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" id="d226693e90">Object Permissions Granted in Standard Data Cloud
              Permission Sets</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d226693e96">data cloud architect </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d226693e99">
              <p>data cloud activation manager</p>
              <p>and</p>
              <p style="margin-bottom:0;"> data cloud user</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d226693e106">Data Cloud activation specialist </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="data cloud architect" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e84 ">Activation Definition</td>

            <td data-label="data cloud activation managerand data cloud user" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e87 ">&nbsp;</td>

            <td data-label="Data Cloud activation specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e96 ">Read, Create, Edit, Delete</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e99 ">Read</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e106 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="data cloud architect" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e84 ">DataSemanticSearch</td>

            <td data-label="data cloud activation managerand data cloud user" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e87 ">January 12, 2024</td>

            <td data-label="Data Cloud activation specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e96 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e99 ">Read, View All Records </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e106 ">Read, View All Records</td>

          </tr>
          <tr class="">
            <td data-label="data cloud architect" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e84 ">DataSemanticSearchDef</td>

            <td data-label="data cloud activation managerand data cloud user" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e87 ">January 12, 2024</td>

            <td data-label="Data Cloud activation specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e96 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e99 ">Read, View All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e106 ">Read, View All Records</td>

          </tr>
          <tr class="">
            <td data-label="data cloud architect" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e84 ">DataSmntcSrchChunkStrtgy</td>

            <td data-label="data cloud activation managerand data cloud user" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e87 ">January 12, 2024</td>

            <td data-label="Data Cloud activation specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e96 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e99 ">Read, View All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e106 ">Read, View All Records</td>

          </tr>
          <tr class="">
            <td data-label="data cloud architect" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e84 ">DataVectorEmbedRelatedFld</td>

            <td data-label="data cloud activation managerand data cloud user" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e87 ">January 12, 2024</td>

            <td data-label="Data Cloud activation specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e96 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e99 ">Read, View All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e106 ">Read, View All Records</td>

          </tr>
          <tr class="">
            <td data-label="data cloud architect" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e84 ">DataVectorEmbedding</td>

            <td data-label="data cloud activation managerand data cloud user" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e87 ">January 12, 2024</td>

            <td data-label="Data Cloud activation specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e96 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e99 ">Read, View All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e106 ">Read, View All Records</td>

          </tr>
          <tr class="">
            <td data-label="data cloud architect" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e84 ">AccessSfDrive</td>

            <td data-label="data cloud activation managerand data cloud user" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e87 ">November 4, 2024</td>

            <td data-label="Data Cloud activation specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e96 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e99 ">—</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e90 d226693e106 ">—</td>

          </tr>
        </tbody>
      </table>

## Legacy Data Cloud Standard Permission Sets

Add these objects and permissions only if your org hasn't enabled enhanced security data spaces and is still using legacy Data Cloud permission sets.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.69421487603306%">
          <col style="width:16.528925619834713%">
          <col style="width:16.69421487603306%">
          <col style="width:16.85950413223141%">
          <col style="width:16.528925619834713%">
          <col style="width:16.69421487603306%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" id="d226693e272">Data Cloud Object Name</th>
            <th scope="col" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" id="d226693e275">Date Object was Added to Data Cloud</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" id="d226693e278">Object Permissions Granted in Standard Data Cloud Permission
              Sets</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d226693e284">
              <p>Data Cloud for Marketing Admin </p>
              <p>and</p>
              <p style="margin-bottom:0;">Data Cloud Admin</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d226693e292">
              <p>Data Cloud for Marketing Data Aware Specialist </p>
              <p>and</p>
              <p style="margin-bottom:0;">Data Cloud Data Aware Specialist </p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d226693e300">
              <p>Data Cloud for Marketing Manager, </p>
              <p>Data Cloud User,</p>
              <p>and</p>
              <p style="margin-bottom:0;"> Data Cloud Marketing Manager</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d226693e310">
              <p>Data Cloud for Marketing Specialist </p>
              <p>and</p>
              <p style="margin-bottom:0;">Data Cloud Marketing Specialist</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data Cloud for Marketing Admin and Data Cloud Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e272 ">Data Graph Definitions</td>

            <td data-label="Data Cloud for Marketing Data Aware Specialist and Data Cloud Data Aware Specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e275 ">March 29, 2023</td>

            <td data-label="Data Cloud for Marketing Manager, Data Cloud User, and Data Cloud Marketing Manager" class="slds-cell-wrap" rowspan="6" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e284 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td data-label="Data Cloud for Marketing Specialist and Data Cloud Marketing Specialist" class="slds-cell-wrap" rowspan="6" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e292 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td class="slds-cell-wrap" rowspan="6" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e300 ">Read, View All Records</td>

            <td class="slds-cell-wrap" rowspan="6" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e310 ">Read, View All Records</td>

          </tr>
          <tr class="">
            <td data-label="Data Cloud for Marketing Admin and Data Cloud Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d226693e272 ">Data Graph Dependency Mappings</td>

            <td data-label="Data Cloud for Marketing Data Aware Specialist and Data Cloud Data Aware Specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d226693e275 ">March 29, 2023</td>

          </tr>
          <tr class="">
            <td data-label="Data Cloud for Marketing Admin and Data Cloud Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d226693e272 ">Data Graph Fields</td>

            <td data-label="Data Cloud for Marketing Data Aware Specialist and Data Cloud Data Aware Specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d226693e275 ">March 29, 2023</td>

          </tr>
          <tr class="">
            <td data-label="Data Cloud for Marketing Admin and Data Cloud Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d226693e272 ">Data Graph Recency Criterias</td>

            <td data-label="Data Cloud for Marketing Data Aware Specialist and Data Cloud Data Aware Specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d226693e275 ">March 29, 2023</td>

          </tr>
          <tr class="">
            <td data-label="Data Cloud for Marketing Admin and Data Cloud Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d226693e272 ">Data Graphs</td>

            <td data-label="Data Cloud for Marketing Data Aware Specialist and Data Cloud Data Aware Specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d226693e275 ">March 29, 2023</td>

          </tr>
          <tr class="">
            <td data-label="Data Cloud for Marketing Admin and Data Cloud Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d226693e272 ">Data Graph Source Objects</td>

            <td data-label="Data Cloud for Marketing Data Aware Specialist and Data Cloud Data Aware Specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d226693e275 ">March 29, 2023</td>

          </tr>
          <tr class="">
            <td data-label="Data Cloud for Marketing Admin and Data Cloud Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e272 ">DataSemanticSearch</td>

            <td data-label="Data Cloud for Marketing Data Aware Specialist and Data Cloud Data Aware Specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e275 ">January 12, 2024</td>

            <td data-label="Data Cloud for Marketing Manager, Data Cloud User, and Data Cloud Marketing Manager" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e284 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td data-label="Data Cloud for Marketing Specialist and Data Cloud Marketing Specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e292 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e300 ">Read, View All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e310 ">Read, View All Records</td>

          </tr>
          <tr class="">
            <td data-label="Data Cloud for Marketing Admin and Data Cloud Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e272 ">DataSemanticSearchDef</td>

            <td data-label="Data Cloud for Marketing Data Aware Specialist and Data Cloud Data Aware Specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e275 ">January 12, 2024</td>

            <td data-label="Data Cloud for Marketing Manager, Data Cloud User, and Data Cloud Marketing Manager" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e284 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td data-label="Data Cloud for Marketing Specialist and Data Cloud Marketing Specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e292 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e300 ">Read, View All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e310 ">Read, View All Records</td>

          </tr>
          <tr class="">
            <td data-label="Data Cloud for Marketing Admin and Data Cloud Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e272 ">DataSmntcSrchChunkStrtgy</td>

            <td data-label="Data Cloud for Marketing Data Aware Specialist and Data Cloud Data Aware Specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e275 ">January 12, 2024</td>

            <td data-label="Data Cloud for Marketing Manager, Data Cloud User, and Data Cloud Marketing Manager" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e284 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td data-label="Data Cloud for Marketing Specialist and Data Cloud Marketing Specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e292 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e300 ">Read, View All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e310 ">Read, View All Records</td>

          </tr>
          <tr class="">
            <td data-label="Data Cloud for Marketing Admin and Data Cloud Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e272 ">DataVectorEmbedRelatedFld</td>

            <td data-label="Data Cloud for Marketing Data Aware Specialist and Data Cloud Data Aware Specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e275 ">January 12, 2024</td>

            <td data-label="Data Cloud for Marketing Manager, Data Cloud User, and Data Cloud Marketing Manager" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e284 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td data-label="Data Cloud for Marketing Specialist and Data Cloud Marketing Specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e292 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e300 ">Read, View All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e310 ">Read, View All Records</td>

          </tr>
          <tr class="">
            <td data-label="Data Cloud for Marketing Admin and Data Cloud Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e272 ">DataVectorEmbedding</td>

            <td data-label="Data Cloud for Marketing Data Aware Specialist and Data Cloud Data Aware Specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e275 ">January 12, 2024</td>

            <td data-label="Data Cloud for Marketing Manager, Data Cloud User, and Data Cloud Marketing Manager" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e284 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td data-label="Data Cloud for Marketing Specialist and Data Cloud Marketing Specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e292 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e300 ">Read, View All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e310 ">Read, View All Records</td>

          </tr>
          <tr class="">
            <td data-label="Data Cloud for Marketing Admin and Data Cloud Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e272 ">AccessSfDrive</td>

            <td data-label="Data Cloud for Marketing Data Aware Specialist and Data Cloud Data Aware Specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e275 ">November 4, 2024</td>

            <td data-label="Data Cloud for Marketing Manager, Data Cloud User, and Data Cloud Marketing Manager" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e284 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td data-label="Data Cloud for Marketing Specialist and Data Cloud Marketing Specialist" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e292 ">Read, Create, Edit, Delete, View All Records, Modify All Records</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e300 ">—</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d226693e278 d226693e310 ">—</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US)
- [_Salesforce Help_: Data 360 Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&release=264.0.0&type=5 "A permission set defines the level of access and visibility that Salesforce users have to data and features in Data 360. Depending on your license, there are several standard permission sets provided for Data 360. The Salesforce admin assigns permission sets to users. We don’t recommend creating a custom permission set for Data 360 access, however you can combine the permissions sets with other Salesforce permission sets.")
- [_Salesforce Help_: Object Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_object_perms.htm&type=5&language=en_US)
- [_Salesforce Help_: Working with Object Settings in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_objects_and_fields.htm&type=5&language=en_US)