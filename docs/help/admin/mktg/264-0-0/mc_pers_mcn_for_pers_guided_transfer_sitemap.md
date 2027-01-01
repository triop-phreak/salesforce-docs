---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9cb74ffa739bd0312b49edfbc48bcc29d530fafa20427f6cdcfe11309282476
title: Convert and Send Your Sitemap to Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_guided_transfer_sitemap.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_sitemap.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c41fe8ae1d87a0bf9305b2d21eeab9dbf4afd02c570340d07083a542d29ee130
description: After you deploy your metadata, convert your Marketing Cloud Personalization sitemap to the Salesforce Interactions SDK format. Then send it to your connected org, where it’s hosted and served to your website.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Convert and Send Your Sitemap to Data 360

After you deploy your metadata, convert your Marketing Cloud Personalization sitemap to the Salesforce Interactions SDK format. Then send it to your connected org, where it’s hosted and served to your website.

When converting and sending your sitemap, keep these considerations in mind.

- The conversion runs in your browser and doesn’t change anything in your org until you send the converted sitemap to Data 360.
- Before you begin, deploy your metadata. Sending a sitemap requires the web connector that the deployment creates.

1. Convert the Marketing Cloud Personalization sitemap.
    1. In Marketing Cloud Personalization, go to **Settings** | **Salesforce Personalization** | **Sitemap Converter**.
    2. In the **Input (Marketing Cloud Personalization)** panel, review the sitemap from your dataset.
        
        By default, the current Marketing Cloud Personalization sitemap is preloaded. To use a different sitemap, click **Upload**, and select a .js file.
    3. Choose how consent defaults in the converted sitemap.
        
        - To keep the current sitemap behavior, select **Default consent to opt in**.
        - To default consent to opted out, deselect **Default consent to opt in**. The converted sitemap doesn’t track or personalize until a visitor opts in.
    4. Click **Convert**.
    5. Review the **Output (Data 360)** panel and the conversion report.
        
        The report flags anything that requires repair or review before you send the sitemap to Data 360.
        
        If the conversion report shows No Consent Configuration Detected, decide how consent defaults for your site, and set **Default consent to opt in** before you send the sitemap. For more information, see [Sitemap Consent Management](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_consent_mgmt.htm&release=264.0.0&type=5 "Both the Marketing Cloud Personalization and Data 360 Web SDKs provide APIs for managing user consent preferences. Use these examples to update consent status, retrieve current consents, and listen for consent change events in your Data 360 sitemap.").
2. Send the converted sitemap to Data 360.
    
    1. Click **Send to Data360**.
    2. From the **Select Dataspace** list, select a data space, and then click **Upload**.
        
        The list preselects the data space selected in the **Deploy** step on the **Guided Transfer** page, or the default data space if that data space no longer exists. Your selection applies only to this upload and isn’t saved.
        
        Select a data space that you already deployed your metadata to. Otherwise, the upload fails because no web connector exists.
    
    When the upload succeeds, the page confirms that the sitemap is live in your org. To copy the converted code, click **Copy**. To save it as a file, from the overflow menu, select **Download file**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_important.png)
    
    Important If the message No Website & Mobile App web connector was found for this dataset in Data Cloud appears, the metadata deployment hasn’t created the web connector for your dataset. Deploy your metadata, and then send the sitemap again.

#### See Also

- [Using the Conversion Report](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_sitemap_conversion_report_using.htm&release=264.0.0&type=5 "Following sitemap conversion, the sitemap conversion tool provides a report detailing the changes made, any errors during the conversion process, and other areas of the sitemap that require added attention.")
- [Sitemap Consent Management](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_consent_mgmt.htm&release=264.0.0&type=5 "Both the Marketing Cloud Personalization and Data 360 Web SDKs provide APIs for managing user consent preferences. Use these examples to update consent status, retrieve current consents, and listen for consent change events in your Data 360 sitemap.")
- [Troubleshooting Your Sitemap Conversion](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_troubleshooting.htm&release=264.0.0&type=5 "We’ve outlined many of the modifications the sitemap converter tool makes to a Marketing Cloud Personalization sitemap during conversion. When reviewing changes to your converted sitemap, use this information as general guidance to locate areas requiring manual intervention or added attention.")