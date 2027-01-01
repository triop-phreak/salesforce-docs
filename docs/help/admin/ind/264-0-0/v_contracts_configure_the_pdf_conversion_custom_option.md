---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26248b8131755503ed974cc785db76092e3f227bd102e046a96d1753d11d312d
title: Configure the PDF Conversion Custom Option
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_configure_the_pdf_conversion_custom_option.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_configure_the_pdf_conversion_custom_option.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 145b258836f5f2c6c2444164037f19469e2bcadd2e30749c5816879ffe0ddde0
description: You can set the PDF Conversion option from the PDFGenerationSource custom setting. What you select and the template type you're using, affects the availability of the documents that you can download and attach after generating documents.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Configure the PDF Conversion Custom Option

You can set the PDF Conversion option from the PDFGenerationSource custom setting. What you select and the template type you're using, affects the availability of the documents that you can download and attach after generating documents.

Before you change this custom setting, make sure you've reviewed the details above.

1. From Setup, in the Quick Find box, enter **Custom**.
2. Click **Custom Settings**.
3. Click **Manage** next to Contract Management Configuration Setup.
4. Click Edit next to **PdfGenerationSource**.
5. Enter one of these options: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d27856e73-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d27856e73-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d27856e73-option" id="d27856e84">Option</th>

            <td style="vertical-align:top;" headers="d27856e73-desc d27856e84">Description</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27856e73-option" id="d27856e93">VlocityClientSide</th>

            <td style="vertical-align:top;" headers="d27856e73-desc d27856e93">This is the Vlocity Client-Side Converter.<ul>
                <li>Supports both Document Generation 1.0 and Document Generation 2.0.</li>

                <li>Select this option to use Document Generation 2.0 functionality for PDF
                  generation.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27856e73-option" id="d27856e110">Salesforce</th>

            <td style="vertical-align:top;" headers="d27856e73-desc d27856e110">This is the Salesforce PDF Rendering Service.<ul>
                <li>Uses the Salesforce Content Platform’s internal PDF generation
                  capabilities.</li>

                <li>This option doesn't provide Document Generation 2.0 functionality.</li>

              </ul>
            </td>

          </tr>
        </tbody></table>
6. Click **Save**.