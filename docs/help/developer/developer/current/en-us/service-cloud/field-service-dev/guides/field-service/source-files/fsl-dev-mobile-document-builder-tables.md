---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c8d963c1c6cc17f793769aa3fb0a1865dd32054c093313b05229c9a5c21f36f
title: Build Custom Tables for Service Documents with LWCs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/fsl-dev-mobile-document-builder-tables.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-mobile-document-builder-tables.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 817a260133dc080578d5f21f7a0d41ab6ba858d4c9c44e8fe223640bf16eab26
products:
  - Field Service
---

# Build Custom Tables for Service Documents with LWCs

Build custom tables for Document Builder with Lightning web components (LWCs).

While Document Builder offers a standard component to create tables for related records, you can also build your own custom tables to suit your company’s needs.

## Design Your Table to Show Data Properly

To ensure that your tables show data properly, use HTML tables to build your LWC for custom tables. The right HTML table formatting organizes your data properly, even when the table overflows or breaks between pages. If information in the table does overflow, column headers repeat on the next page.

Here’s a sample markup that calls out the header row, ensuring that the header is repeated across pages.


## Example

```nolang
<table>
  <thead>
       <tr>
           <th>Company</th>
           <th>Contact</th>
           <th>Country</th>
       </tr>
   </thead>
   <tbody>
       <tr>
           <td>Alfreds Futterkiste</td>
           <td>Maria Anders</td>
           <td>Germany</td>
       </tr>
       <tr>
           <td>Centro comercial Moctezuma</td>
           <td>Francisco Chang</td>
           <td>Mexico</td>
       </tr>
   </tbody>
</table>

```

