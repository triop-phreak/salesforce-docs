---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c3af2b7953a51e3b5dc02317bc851ef626a363ac6f3882c0c5064011b8c4941
title: WebDAV Client Permissions JSON Format
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_webdav_client_permissions_json_format.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_webdav_client_permissions_json_format.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0ecc4650fb76869c5947fc7b3f831b2d355ae7429addf5b8942f53029d31e7b
description: The JSON configuration document for WebDAV client permissions lists each API client and the directories and operations it can access.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# WebDAV Client Permissions JSON Format

The JSON configuration document for WebDAV client permissions lists each API client and the directories and operations it can access.

## Example

The following example shows the format of the JSON configuration document:

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

```
{  
   "clients":[  
      {  
         "client_id":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
         "permissions":[  
            {  
               "path":"/impex/src/foo",
               "operations":[  
                  "read_write"
               ]
            },
            {  
               "path":"/impex/src/logs",
               "operations":[  
                  "read"
               ]
            },
            {  
               "path":"/catalogs",
               "operations":[  
                  "read"
               ]
            }
         ]
      },
      {  
         "client_id":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaab",
         "permissions":[  
            {  
               "path":"/impex/",
               "operations":[  
                  "read_write"
               ]
            }
         ]
      }
   ]
}
```

## Configuration Document

Use this document to configure WebDAV client permissions for multiple client applications in your organization.

   
| Property | Type | Constraints | Description |
| --- | --- | --- | --- |
| `clients` | \[ [Client](https://help.salesforce.com/s/articleView?id=cc.b2c_webdav_client_permissions_json_format.htm&release=264.0.0&type=5)\] | N/A | Array of client-specific permission documents |

## Client Document

Use this document to define WebDAV permissions for a client application.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138531e126">Property</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138531e129">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138531e132">Constraints</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138531e135">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d138531e126 ">
              <code>client_id</code>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d138531e129 ">String</td>

            <td data-label="Constraints" class="slds-cell-wrap" style="vertical-align:top;" headers="d138531e132 ">mandatory=true, nullable=false</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d138531e135 ">The client ID indicating the API client for which the permissions are
              configured</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d138531e126 ">
              <code>permissions</code>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d138531e129 ">[ <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_webdav_client_permissions_json_format.htm&amp;release=264.0.0&amp;type=5">Permissions</a>]</td>

            <td data-label="Constraints" class="slds-cell-wrap" style="vertical-align:top;" headers="d138531e132 ">mandatory=true, nullable=false</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d138531e135 ">
              <p>Array of directory-based permissions documents</p>
              <p style="margin-bottom:0;"> Permission paths can't intersect each other. For example, these two paths intersect and are therefore invalid:
                <code>/impex/src</code> and <code>/impex/src/foo</code>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Permissions Document

Use this document to configure WebDAV permissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138531e218">Property</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138531e221">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138531e224">Constraints</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138531e227">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d138531e218 ">
              <code>path</code>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d138531e221 ">String</td>

            <td data-label="Constraints" class="slds-cell-wrap" style="vertical-align:top;" headers="d138531e224 ">mandatory=true, nullable=false. The <code>path</code> must begin
              with <code>/impex</code>, <code>/cartridges</code>,
              <code>/catalogs</code>, <code>/dynamic</code>, <code>/libraries</code>,
              <code>/logs</code>, <code>/static</code>, or
              <code>/securitylogs</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d138531e227 ">
              <p>Directory for which the WebDAV permission is granted, including all subdirectories. File-specific permissions aren't permitted.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You can grant only read permissions, not read_write permissions, for files in the <code>/securitylogs</code> path.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d138531e218 ">
              <code>operations</code>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d138531e221 ">[String]</td>

            <td data-label="Constraints" class="slds-cell-wrap" style="vertical-align:top;" headers="d138531e224 ">mandatory=true, nullable=false, minItems=1</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d138531e227 ">
              <p>Array of operations granted on this directory. Possible values are <code>read</code> and <code>read_write</code>.</p>
              <p>Read-only WebDAV commands are <code>GET</code>,
                <code>OPTIONS</code>, <code>PROPFIND</code>.
              </p>
              <p>Read-write WebDAV commands are <code>COPY</code>, <code>MOVE</code>,
                <code>DELETE</code>, <code>MKCOL</code>, <code>PUT</code>,
                <code>POST</code>, <code>PROPPATCH</code>,
                <code>ZIP</code>, and <code>UNZIP</code>.
              </p>
              <p>To use the <code>COPY</code> command, the client needs
                <code>read</code> permissions for the source directory and
                <code>read_write</code> permissions for the target directory.
              </p>
              <p style="margin-bottom:0;">To use the <code>MOVE</code> command, the client needs
                <code>read_write</code> permissions for both the source and target
                directories.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Configure WebDAV Client Permissions](https://help.salesforce.com/s/articleView?id=cc.b2c_web_dav_client_permissions.htm&release=264.0.0&type=5 "Edit the JSON configuration document in Business Manager to set which API clients can access which WebDAV directories.")