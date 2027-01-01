---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a89f5feeebc527fe5fd2720e1639189095758a4d112853590f6f4b3c94d59536
title: Understanding Sharing
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/apex_bulk_sharing_understanding.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9cb97c6eab816d18c2314bdb80ff361d94073625ebc4edece95b88b788da699
description: Sharing enables record-level access control for all custom objects, as well as many standard objects (such as Account, Contact, Opportunity and Case). Administrators first set an object’s organization-wide default sharing access level, and then grant additional access based on record ownership, the role hierarchy, sharing rules, and manual sharing. Developers can then use Apex managed sharing to grant additional access programmatically with Apex.
---
# Understanding Sharing

Sharing enables record-level access control for all custom objects, as well as many standard objects (such as Account, Contact, Opportunity and Case). Administrators first set an object’s organization-wide default sharing access level, and then grant additional access based on record ownership, the role hierarchy, sharing rules, and manual sharing. Developers can then use Apex managed sharing to grant additional access programmatically with Apex.

Most sharing for a record is maintained in a related sharing object, similar to an access control list (ACL) found in other platforms.

## Types of Sharing

Salesforce has the following types of sharing:

- **Managed Sharing**: Managed sharing involves sharing access granted by Lightning Platform based on record ownership, the role hierarchy, and sharing rules:
    
    - **Record Ownership**: Each record is owned by a user or optionally a queue for custom objects, cases and leads. The record owner is automatically granted Full Access, allowing them to view, edit, transfer, share, and delete the record.
    - **Role Hierarchy**: The role hierarchy enables users above another user in the hierarchy to have the same level of access to records owned by or shared with users below. Consequently, users above a record owner in the role hierarchy are also implicitly granted Full Access to the record, though this behavior can be disabled for specific custom objects. The role hierarchy is not maintained with sharing records. Instead, role hierarchy access is derived at runtime. For more information, see “Controlling Access Using Hierarchies” in the Salesforce online help.
    - **Sharing Rules**: Sharing rules are used by administrators to automatically grant users within a given group or role access to records owned by a specific group of users. Sharing rules cannot be added to a package and cannot be used to support sharing logic for apps installed from AppExchange.
        
        Sharing rules can be based on record ownership or other criteria. You can’t use Apex to create criteria-based sharing rules. Also, criteria-based sharing cannot be tested using Apex.
    
    All implicit sharing added by Force.com managed sharing cannot be altered directly using the Salesforce user interface, SOAP API, or Apex.
- **User Managed Sharing, also known as Manual Sharing**: User managed sharing allows the record owner or any user with Full Access to a record to share the record with a user or group of users. This is generally done by an end user, for a single record. Only the record owner and users above the owner in the role hierarchy are granted Full Access to the record. It is not possible to grant other users Full Access. Users with the “Modify All Records” object-level permission for the given object or the “Modify All Data” permission can also manually share a record. User managed sharing is removed when the record owner changes or when the access granted in the sharing does not grant additional access beyond the object's organization-wide sharing default access level.
- **Apex Managed Sharing**: Apex managed sharing provides developers with the ability to support an application’s particular sharing requirements programmatically through Apex or the SOAP API. This type of sharing is similar to managed sharing. Only users with “Modify All Data” permission can add or change Apex managed sharing on a record. Apex managed sharing is maintained when the record owner changes or is deactivated.
    
    ![Note](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/images/icon_note.png)
    
    #### Note
    
    Apex sharing reasons and Apex managed sharing recalculation are only available for custom objects.

## The Sharing Reason Field

In the Salesforce user interface, the Reason field on a custom object specifies the type of sharing used for a record. This field is called rowCause in Apex or the API.

Each of the following list items is a type of sharing used for records. The tables show Reason field value, and the related rowCause value.

**Managed Sharing**

| Reason Field Value | rowCause Value (Used in Apex or the API) |
| --- | --- |
| Account Sharing | ImplicitChild |
| Associated record owner or sharing | ImplicitParent |
| Owner | Owner |
| Opportunity Team | Team |
| Sharing Rule | Rule |
| Territory Assignment Rule | TerritoryRule |

**User Managed Sharing**

<table class="featureTable sort_table" summary="">


          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d12174e229">
                <span class="keyword parmname">Reason Field</span> Value
              </th>

              <th class="featureTableHeader  " id="d12174e234">
                <samp class="ph codeph">rowCause</samp> Value (Used in
                Apex or the API)
              </th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d12174e229" data-title="Reason Field Value">Manual Sharing</td>

              <td class="entry" headers="d12174e234" data-title="rowCause Value (Used in Apex or the API)"><samp class="codeph apex_code">Manual</samp></td>

            </tr>

            <tr>
              <td class="entry" headers="d12174e229" data-title="Reason Field Value">Territory Manual</td>

              <td class="entry" headers="d12174e234" data-title="rowCause Value (Used in Apex or the API)">
                <samp class="codeph apex_code">TerritoryManual</samp>
                <p class="p">With
                  Enterprise Territory Management in API version 45.0 and later,
                  <samp class="codeph nolang">Territory2AssociationManual</samp> replaces <samp class="codeph nolang">TerritoryManual</samp>.
                </p>
              </td>

            </tr>

          </tbody>

        </table>

**Apex Managed Sharing**

| Reason Field Value | rowCause Value (Used in Apex or the API) |
| --- | --- |
| Defined by developer | Defined by developer |

The displayed reason for Apex managed sharing is defined by the developer.

## Access Levels

When determining a user’s access to a record, the most permissive level of access is used. Most share objects support the following access levels:

<table class="featureTable sort_table" summary="">



          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d12174e341">Access Level</th>

              <th class="featureTableHeader vertical-align-top " id="d12174e344">API Name</th>

              <th class="featureTableHeader vertical-align-top " id="d12174e347">Description</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d12174e341" data-title="Access Level">Private</td>

              <td class="entry" headers="d12174e344" data-title="API Name">None</td>

              <td class="entry" headers="d12174e347" data-title="Description">Only the record owner and users above the record owner in the
                role hierarchy can view and edit the record. This access level only
                applies to the AccountShare object.</td>

            </tr>

            <tr>
              <td class="entry" headers="d12174e341" data-title="Access Level">Read Only</td>

              <td class="entry" headers="d12174e344" data-title="API Name">Read</td>

              <td class="entry" headers="d12174e347" data-title="Description">The specified user or group can view the record only.</td>

            </tr>

            <tr>
              <td class="entry" headers="d12174e341" data-title="Access Level">Read/Write</td>

              <td class="entry" headers="d12174e344" data-title="API Name">Edit</td>

              <td class="entry" headers="d12174e347" data-title="Description">The specified user or group can view and edit the record.</td>

            </tr>

            <tr>
              <td class="entry" headers="d12174e341" data-title="Access Level">Full Access</td>

              <td class="entry" headers="d12174e344" data-title="API Name">All</td>

              <td class="entry" headers="d12174e347" data-title="Description">The specified user or group can view, edit, transfer, share, and
                delete the record. <p class="p">This access level can only be granted with
                  managed sharing.</p>

              </td>

            </tr>

          </tbody>

        </table>

## Sharing Considerations

If a trigger changes the owner of a record, the running user must have read access to the new owner’s user record, if the trigger is started through

- API
- Standard user interface
- Standard Visualforce controller
- Class defined with the with sharing keyword

If a trigger is started through a class that’s not defined with the with sharing keyword, the trigger runs in system mode. In this case, the trigger doesn’t require the running user to have specific access.