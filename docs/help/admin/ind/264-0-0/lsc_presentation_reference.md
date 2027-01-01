---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e85f5083267832379fca0777833af6440e2de406aa54fe48b2a74194c9c98c2b
title: Guidelines for Life Sciences Presentations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db98921debab1e65d581cf41c4d0880e5f9509cb9d469d04fb5652df5be5ae78
description: "Create presentation source files that admins can upload to Life Sciences Customer Engagement and distribute to sales reps. To personalize content for healthcare professionals (HCPs) and healthcare organizations (HCOs), include dynamic content in presentation files. Life Sciences Customer Engagement supports two types of source files for presentations: ZIP files and PDFs."
products:
  - Life Sciences
release: "264"
---
# Guidelines for Life Sciences Presentations

Create presentation source files that admins can upload to Life Sciences Customer Engagement and distribute to sales reps. To personalize content for healthcare professionals (HCPs) and healthcare organizations (HCOs), include dynamic content in presentation files. Life Sciences Customer Engagement supports two types of source files for presentations: ZIP files and PDFs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

When you create source files for Intelligent Content presentations, design content to be responsive for different iOS devices.

- **[ZIP Files as Sources for Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_zip_file_sources.htm&release=264.0.0&type=5)**  
    To use ZIP files as the source for Intelligent Content presentations, create a separate ZIP file for each page in the presentation. In each individual ZIP file, include the HTML content for the presentation page. In Life Sciences Customer Engagement, pages are grouped into presentations, and each page shows separately in the presentation player. Admins can also associate each presentation page with a product and a key message. Salesforce tracks presentation metrics for each page so that you can analyze and improve performance over time.
- **[PDFs as Sources for Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_pdf_sources.htm&release=264.0.0&type=5)**  
    To create PDF source files for Intelligent Content presentations, include all presentation content in a single PDF. Each page of the PDF source file shows as a separate presentation page in the presentation player.
- **[Design Recommendations for Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_design_recommendations.htm&release=264.0.0&type=5)**  
    Follow these design recommendations when you create presentation source files for Life Sciences Customer Engagement so that your content doesn't conflict with player controls during presentations.
- **[Best Practices to Send Presentations in Emails](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_email_best_practices.htm&release=264.0.0&type=5)**  
    Follow this guidance when you create presentation source files to send in emails in Life Sciences Customer Engagement.
- **[Dynamic Capabilities for Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_dynamic_capabilities.htm&release=264.0.0&type=5)**  
    Life Sciences Customer Engagement uses a presentation player that's powered by a Mustache template processor to display dynamic content. Before a page loads, data is collected as a JSON string and fed into the template processor, which uses it to fill in the content placeholders on the presentation page. In the presentation player, users see the fully populated presentation page.