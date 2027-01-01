---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecf66bd32aef5b63923d38a934c12ceb31cb154ac496b5524f8da3fe8cb02da7
title: Add or Edit Custom Metadata Records Declaratively
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custommetadatatypes_ui_populate.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_ui_populate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6aac161af3e0d47da29341aa7a4bec89cf85ab440a98c74a2ddaa6202f44c1f7
description: You can add, modify, or delete a custom metadata record declaratively from Setup.
products:
  - Salesforce Platform
release: "264"
---
# Add or Edit Custom Metadata Records Declaratively

You can add, modify, or delete a custom metadata record declaratively from Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>,
                <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
              <p style="margin-bottom:0;">You can
                create, edit, and delete custom metadata type records from
                installed packages in: <strong>Group</strong> and <strong>Professional</strong>
                Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8443e80">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8443e80 ">To create or modify custom metadata records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8443e80 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Search Setup for **Custom Metadata Types**.
2. On the All Custom Metadata Types page, click **Manage Records** next to the custom metadata type for which you want to add or modify records.
3. On the list of custom metadata records, click **New**, or click **Edit** to modify an existing custom metadata record.
4. Fill out the fields.
5. The **Protected Component** checkbox determines whether the record is protected.
    
    When a custom metadata type is released in a managed package, access is limited in specific ways.
    
    - Code that’s in the same managed package as custom metadata records can read the records.
    - Code that’s in the same managed package as custom metadata types can read the records that belong to that type.
    - Code that’s in a managed package that doesn’t contain either the type or the protected record can’t read the protected records.
    - Code that the subscriber creates and code that’s in an unmanaged package can’t read the protected records.
    - The developer can modify protected records with a package upgrade or by using the Metadata Apex classes (if the Apex code is in the same namespace as either the records or their type).
    - The subscriber can’t read or modify protected records. The developer name of a protected record can’t be changed after release.
    - The subscriber can’t create records of a protected type.
    
    Records that are hidden by these access rules are also unavailable to REST, SOAP, SOQL, and Setup.
6. Click **Save**.

#### See Also

- [Custom Metadata Types](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_overview.htm&release=264.0.0&type=5 "You can create your own declarative developer frameworks for internal teams, partners, and customers. Rather than building apps from data, you can build apps that are defined and driven by their own types of metadata. Metadata is the information that describes the configuration of each customer’s organization.")