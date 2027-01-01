---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e87394611dec6be9e681846de7e9fa286245ee254ffbb3f401143c5e920e8a0e
title: Email Template ZIP Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_template_zip_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_zip_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07be26c8ecd28fb9a1f30776d1b64106b414ee78641f2dea3d2c79c266bbc558
description: Create a ZIP file that contains email template data. In Life Sciences Customer Engagement, admins upload these ZIP files to create and share email templates with field users.
products:
  - Life Sciences
release: "264"
---
# Email Template ZIP Files

Create a ZIP file that contains email template data. In Life Sciences Customer Engagement, admins upload these ZIP files to create and share email templates with field users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

In each email template ZIP file, include these content types.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26374e69">Content</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26374e72">Required</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26374e75">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Content" class="slds-cell-wrap" style="vertical-align:top;" headers="d26374e69 ">Index HTML File</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d26374e72 ">Required</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26374e75 ">
            <p>An HTML file that contains the HTML code for the email template. Salesforce inserts the
              HTML file content into email bodies. The file name must be <samp class="filepath">index.html</samp>.
            </p>
            <p style="margin-bottom:0;">To use several languages within a single email template so that users can send emails
              based on the recipient’s language, include 1 additional index.html file for each language in
              the ZIP file. In the file name, include a language suffix to match the ISO code, for
              example, <samp class="filepath">index_en_US.html</samp> or <samp class="filepath">index_fr.html</samp>. ISO
              codes are case-sensitive.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Content" class="slds-cell-wrap" style="vertical-align:top;" headers="d26374e69 ">Thumbnail File</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d26374e72 ">Required</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26374e75 ">
            <p>A JPG file to use as the preview image for the email template. The file name must be
              <samp class="filepath">thumbnail.jpg</samp>.
            </p>
            <ul>
              <li>The thumbnail file size limit is 2.97MB.</li>

              <li>The optimal image resolution is 220x280 pixels.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Content" class="slds-cell-wrap" style="vertical-align:top;" headers="d26374e69 ">Attachments Folder</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d26374e72 ">Optional</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26374e75 ">
            <p>A folder that contains email attachments. The folder name must be
              <samp class="filepath">attachments</samp>. Each individual file in the attachments folder must be
              less than 2.97 MB.
            </p>
            <ul>
              <li>These attachment formats are supported:<ul>
                  <li>Documents</li>

                  <li>Images</li>

                  <li>Audio</li>

                  <li>Video</li>

                  <li>Archives</li>

                </ul>
              </li>

              <li>To mark attachments as required, include a <samp class="parmname">required__</samp> prefix in the
                file name. Users can’t deselect, modify, or remove these attachments.</li>

              <li>Attachment file names can’t include semicolons.</li>

              <li>For emails to process correctly, attachments must be under 6 MB.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Content" class="slds-cell-wrap" style="vertical-align:top;" headers="d26374e69 ">Fragments Folder</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d26374e72 ">Optional</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26374e75 ">A folder of fragments, which are HTML content blocks that users can combine in the
            email body text to customize the email. The folder name must be
            <samp class="filepath">fragments</samp>.
          </td>

        </tr>
      </tbody>
    </table>

This example email template shows the customer's name and the sales rep’s name. For information about the attributes that you can include in the template, see [Supported Attributes in Email Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_attributes.htm&release=264.0.0&type=5 "By using Mustache variables, you can access Life Sciences attributes dynamically from an email template.").

```
<!DOCTYPE html>
<html>
	<body>
		<p>
			Hi {{recipient.name}}, this is an email from a {{sender.firstname}}
			{{sender.lastname}}
		</p>
	</body>
</html>
```