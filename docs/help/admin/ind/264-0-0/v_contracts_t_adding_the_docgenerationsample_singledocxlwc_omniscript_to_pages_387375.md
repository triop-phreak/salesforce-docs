---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3800b80552ba7ca4741a67ef28f1a63456557931def91e72cbe5b4019f8180d6
title: Adding the docGenerationSample/singleDocxLwc Omniscript to Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_adding_the_docgenerationsample_singledocxlwc_omniscript_to_pages_387375.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_adding_the_docgenerationsample_singledocxlwc_omniscript_to_pages_387375.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2433c61dc27e48eeeb7858fe56aa1e2e328e22b4c2a47dd6813d695780936f5d
description: Your users can easily access the docGenerationSample/singleDocxLwc Omniscript from Contracts, Quotes, Orders, or Opportunities.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Adding the docGenerationSample/singleDocxLwc Omniscript to Pages

Your users can easily access the docGenerationSample/singleDocxLwc Omniscript from Contracts, Quotes, Orders, or Opportunities.

For details about the docGenerationSample/singleDocxLwc Omniscript, see [Using the docGenerationSample/singleDocxLwc Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singledocxlwc_omniscript_387185.htm&release=264.0.0&type=5 "This Omniscript generates one document from your Microsoft Word DOCX document templates or your Microsoft PowerPoint PPTX document templates. You enter the Object ID, pick a template, select different options for generating, and CLM generates the document.").

![Illustrates the Omniscript UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/singledocxlwcomniscript.png)

1. Go to the page to which you want to add the Omniscript, such as **Quotes**.
2. Choose **Setup** > **Edit Page**.
3. Click the tabs area.
4. Click **Add Tab**.
5. Click the name of the new tab.
6. In the **Tab Label** field, select **Custom**.
7. In the **Custom Label** field, enter a name for the Omniscript tab, such as Doc Generation OS.
8. Click **Done**.
9. Click the tab you just created.
10. In the Search components box, enter **docGen**.
11. Select **docGenerationSample/singleDocxLwc** and drag it to the new tab area.
12. Click **Save**.
13. Click **Activate**.
14. Set the page as the org default.
15. Click **Close**.
16. Click **Back** and view your edited page with the Omniscript tab.
    
    Now users can access this Omniscript through the page.